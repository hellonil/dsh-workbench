/**
 * Bot panel: OKR, board todos with execution progress, and the approval queue.
 */

import { useState } from 'react'
import { Button, Input } from '@deepseek-ai/dsh-client-ui-primitives'
import type { HostObservable, InjectFace, PropsLocale } from '@deepseek-ai/dsh-client-ui-slots'
import {
  currentPeriod, decidedApprovals, keyResultProgress, okrProgress, pendingApprovals,
  type Approval, type BotState, type KeyResult, type Okr,
} from './bot-model.ts'
import type { BotActions } from './bot-store.ts'
import {
  boardDate, getTaskRun, isBoard, isTaskCompleted, rowsFor, type Board, type Task,
} from './board-model.ts'
import type { BoardActions } from './board-store.ts'
import type { ExecutionActions } from './execution-actions.ts'
import { TaskRunIndicator } from './TaskControls.tsx'
import { useTaskRunStatus } from './TaskExecution.tsx'

type BotPageId = 'okr' | 'tasks' | 'approvals'
type Translate = BotPageProps['t']

/** Services injected into the Bot panel. */
export interface BotInjected {
  now: () => number
  botActions: BotActions
  boardActions: Pick<BoardActions, 'setCompleted'>
  execution?: ExecutionActions | undefined
  hooks: { bot: HostObservable<BotState>; board: HostObservable<Board> }
}

export type BotPageProps = InjectFace<BotInjected> & PropsLocale<'autoTodo'>

function percent(value: number): number {
  return Math.round(value * 100)
}

function tasksOn(board: Board, date: string): { must: Task[]; inbox: Task[] } {
  const flatten = (column: 'must' | 'optional') => rowsFor(board, column, date, []).flatMap(row =>
    row.kind === 'task' ? [row.task] : row.tasks)
  return { must: flatten('must'), inbox: flatten('optional') }
}

function latestProgress(task: Task): string | undefined {
  return task.progress?.at(-1)?.text
}

/**
 * Render the Bot panel.
 * @param props - Bot store, board store, clock, and copy.
 * @returns the OKR, tasks, or approvals page.
 */
export function BotPage({
  useBot, useBoard, botActions, boardActions, execution, now, t,
}: BotPageProps) {
  const bot = useBot(state => state)
  const stored = useBoard(state => state)
  const board = isBoard(stored) ? stored : null
  const [page, setPage] = useState<BotPageId>('okr')
  const today = boardDate(now())
  const pending = pendingApprovals(bot)

  return (
    <div className="dsh-auto-todo-page dsh-bot-page">
      <div className="dsh-auto-todo-main">
        <header className="dsh-auto-todo-header">
          <div className="dsh-bot-identity">
            <h1>{bot.name}</h1>
            <label className="dsh-bot-nameField">
              <span>{t('bot.name')}</span>
              <Input value={bot.name} aria-label={t('bot.name')}
                onChange={event => { void botActions.setBotName(event.target.value) }} />
            </label>
          </div>
          <nav className="dsh-auto-todo-switcher" aria-label={t('bot.panel')}>
            {(['okr', 'tasks', 'approvals'] as const).map(id => (
              <Button key={id} type="button" size="sm" variant="ghost" className="dsh-auto-todo-switchBtn"
                aria-current={page === id ? 'page' : undefined}
                onClick={() => { setPage(id) }}>
                {id === 'approvals' && pending.length > 0
                  ? t('bot.nav.approvalsCount', { count: pending.length })
                  : t(`bot.nav.${id}`)}
              </Button>
            ))}
          </nav>
        </header>
        {page === 'okr' && <OkrSection bot={bot} actions={botActions} now={now} t={t} />}
        {page === 'tasks' && (
          <TasksSection board={board} date={today} actions={boardActions} execution={execution} t={t} />
        )}
        {page === 'approvals' && (
          <ApprovalsSection bot={bot} board={board} date={today} actions={botActions} execution={execution} now={now} t={t} />
        )}
      </div>
    </div>
  )
}

function OkrSection({ bot, actions, now, t }: {
  bot: BotState
  actions: BotActions
  now: () => number
  t: Translate
}) {
  const [period, setPeriod] = useState(() => currentPeriod(now()))
  const [objective, setObjective] = useState('')

  function add(): void {
    if (!objective.trim()) return
    void actions.addOkr(period, objective, now())
    setObjective('')
  }

  return (
    <section className="dsh-bot-section" aria-label={t('bot.nav.okr')}>
      <form className="dsh-bot-composer" onSubmit={event => { event.preventDefault(); add() }}>
        <label>{t('bot.okr.period')}<Input value={period} onChange={event => { setPeriod(event.target.value) }} /></label>
        <label className="dsh-bot-grow">{t('bot.okr.objective')}
          <Input value={objective} placeholder={t('bot.okr.objectivePlaceholder')}
            onChange={event => { setObjective(event.target.value) }} />
        </label>
        <Button type="submit" variant="primary" disabled={!objective.trim()}>{t('bot.okr.add')}</Button>
      </form>
      {bot.okrs.length === 0 && <p className="dsh-auto-todo-empty">{t('bot.okr.empty')}</p>}
      <ul className="dsh-bot-list">
        {bot.okrs.map(okr => <OkrCard key={okr.id} okr={okr} actions={actions} t={t} />)}
      </ul>
    </section>
  )
}

function OkrCard({ okr, actions, t }: { okr: Okr; actions: BotActions; t: Translate }) {
  const [title, setTitle] = useState('')
  const [target, setTarget] = useState('100')
  const [unit, setUnit] = useState('%')
  const progress = okrProgress(okr)

  function addResult(): void {
    if (!title.trim()) return
    void actions.addKeyResult(okr.id, title, Number(target), unit)
    setTitle('')
  }

  return (
    <li className="dsh-auto-todo-card dsh-bot-card">
      <div className="dsh-bot-cardHead">
        <div>
          <p className="dsh-bot-period">{okr.period}</p>
          <h2>{okr.objective}</h2>
        </div>
        <div className="dsh-bot-cardMeta">
          <strong>{t('bot.okr.progress', { percent: percent(progress) })}</strong>
          <Button size="sm" variant="ghost" onClick={() => { void actions.deleteOkr(okr.id) }}>{t('bot.okr.delete')}</Button>
        </div>
      </div>
      <div className="dsh-bot-meter" role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent(progress)}
        aria-label={t('bot.okr.progress', { percent: percent(progress) })}>
        <span style={{ width: `${percent(progress)}%` }} />
      </div>
      {okr.keyResults.length === 0 && <p className="dsh-auto-todo-muted">{t('bot.okr.krEmpty')}</p>}
      <ul className="dsh-bot-krList">
        {okr.keyResults.map(result => (
          <KeyResultRow key={result.id} okrId={okr.id} result={result} actions={actions} t={t} />
        ))}
      </ul>
      <form className="dsh-bot-composer" onSubmit={event => { event.preventDefault(); addResult() }}>
        <label className="dsh-bot-grow">{t('bot.okr.krTitle')}
          <Input value={title} onChange={event => { setTitle(event.target.value) }} />
        </label>
        <label>{t('bot.okr.target')}
          <Input type="number" value={target} onChange={event => { setTarget(event.target.value) }} />
        </label>
        <label>{t('bot.okr.unit')}
          <Input value={unit} onChange={event => { setUnit(event.target.value) }} />
        </label>
        <Button type="submit" variant="outline" disabled={!title.trim()}>{t('bot.okr.krAdd')}</Button>
      </form>
    </li>
  )
}

function KeyResultRow({ okrId, result, actions, t }: {
  okrId: string
  result: KeyResult
  actions: BotActions
  t: Translate
}) {
  const progress = keyResultProgress(result)
  return (
    <li className="dsh-bot-kr">
      <div className="dsh-bot-krHead">
        <span>{result.title}</span>
        <span>{t('bot.okr.krValue', { current: result.current, target: result.target, unit: result.unit })}</span>
      </div>
      <div className="dsh-bot-meter" role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent(progress)}
        aria-label={result.title}>
        <span style={{ width: `${percent(progress)}%` }} />
      </div>
      <div className="dsh-bot-krEdit">
        <label>{t('bot.okr.current')}
          <Input type="number" value={String(result.current)}
            onChange={event => { void actions.updateKeyResult(okrId, result.id, { current: Number(event.target.value) }) }} />
        </label>
        <Button size="sm" variant="ghost" onClick={() => { void actions.deleteKeyResult(okrId, result.id) }}>
          {t('bot.okr.krDelete')}
        </Button>
      </div>
    </li>
  )
}

function TasksSection({ board, date, actions, execution, t }: {
  board: Board | null
  date: string
  actions: Pick<BoardActions, 'setCompleted'>
  execution?: ExecutionActions | undefined
  t: Translate
}) {
  if (board === null) return <p className="dsh-auto-todo-empty">{t('bot.tasks.needBoard')}</p>
  const { must, inbox } = tasksOn(board, date)
  const done = must.filter(task => isTaskCompleted(task, date)).length
  return (
    <section className="dsh-bot-section" aria-label={t('bot.nav.tasks')}>
      <p className="dsh-bot-summary">{t('bot.tasks.progress', { done, total: must.length })}</p>
      <TaskGroup title={t('bot.tasks.must')} tasks={must} date={date} empty={t('bot.tasks.empty')}
        actions={actions} execution={execution} t={t} />
      <TaskGroup title={t('bot.tasks.inbox')} tasks={inbox} date={date} empty={t('bot.tasks.inboxEmpty')}
        actions={actions} execution={execution} t={t} />
    </section>
  )
}

function TaskGroup({ title, tasks, date, empty, actions, execution, t }: {
  title: string
  tasks: Task[]
  date: string
  empty: string
  actions: Pick<BoardActions, 'setCompleted'>
  execution?: ExecutionActions | undefined
  t: Translate
}) {
  return (
    <section className="dsh-auto-todo-card dsh-bot-card">
      <h2>{title}</h2>
      {tasks.length === 0 && <p className="dsh-auto-todo-empty">{empty}</p>}
      <ul className="dsh-bot-list">
        {tasks.map(task => (
          <BotTaskRow key={task.id} task={task} date={date} actions={actions} execution={execution} t={t} />
        ))}
      </ul>
    </section>
  )
}

function BotTaskRow({ task, date, actions, execution, t }: {
  task: Task
  date: string
  actions: Pick<BoardActions, 'setCompleted'>
  execution?: ExecutionActions | undefined
  t: Translate
}) {
  const done = isTaskCompleted(task, date)
  const run = getTaskRun(task, date)
  const sessionId = run?.sessionId
  const status = useTaskRunStatus(run, execution)
  const progress = latestProgress(task)
  return (
    <li className="dsh-bot-task">
      <button type="button" role="checkbox" aria-label={task.title} aria-checked={done} className="dsh-auto-todo-box"
        onClick={() => { void actions.setCompleted(task.id, date, !done) }}>
        <span className="dsh-auto-todo-boxMark" aria-hidden="true">
          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M1.5 8.4 3.5 6.4 6.2 9.1 12.4 2.9 14.5 5 6.2 13.3Z" />
          </svg>
        </span>
      </button>
      <div className="dsh-bot-taskBody">
        <div className="dsh-bot-taskHead">
          <span className={done ? 'dsh-auto-todo-doneTitle' : undefined}>{task.title}</span>
          <TaskRunIndicator status={status} launchFailed={run?.status === 'failed'} t={t} showLabel />
        </div>
        {progress !== undefined && <p className="dsh-auto-todo-muted">{t('bot.tasks.latest', { text: progress })}</p>}
        {task.details?.nextStep && <p className="dsh-auto-todo-muted">{t('bot.tasks.next', { text: task.details.nextStep })}</p>}
      </div>
      {sessionId !== undefined && execution !== undefined && (
        <Button size="sm" variant="outline" onClick={() => { execution.open(sessionId) }}>{t('run.open')}</Button>
      )}
    </li>
  )
}

function ApprovalsSection({ bot, board, date, actions, execution, now, t }: {
  bot: BotState
  board: Board | null
  date: string
  actions: BotActions
  execution?: ExecutionActions | undefined
  now: () => number
  t: Translate
}) {
  const [title, setTitle] = useState('')
  const [summary, setSummary] = useState('')
  const pending = pendingApprovals(bot)
  const history = decidedApprovals(bot)
  const waiting = board === null ? [] : [...tasksOn(board, date).must, ...tasksOn(board, date).inbox]
    .filter(task => getTaskRun(task, date)?.status === 'submitted')

  function enqueue(): void {
    if (!title.trim()) return
    void actions.addApproval({ title, summary, kind: 'custom' }, now())
    setTitle('')
    setSummary('')
  }

  return (
    <section className="dsh-bot-section" aria-label={t('bot.nav.approvals')}>
      <form className="dsh-bot-composer" onSubmit={event => { event.preventDefault(); enqueue() }}>
        <label className="dsh-bot-grow">{t('bot.approvals.title')}
          <Input value={title} onChange={event => { setTitle(event.target.value) }} />
        </label>
        <label className="dsh-bot-grow">{t('bot.approvals.summary')}
          <Input value={summary} onChange={event => { setSummary(event.target.value) }} />
        </label>
        <Button type="submit" variant="primary" disabled={!title.trim()}>{t('bot.approvals.add')}</Button>
      </form>
      {waiting.length > 0 && (
        <section className="dsh-auto-todo-card dsh-bot-card">
          <h2>{t('bot.approvals.waiting')}</h2>
          <ul className="dsh-bot-list">
            {waiting.map(task => (
              <WaitingRow key={task.id} task={task} date={date} bot={bot} actions={actions} execution={execution} now={now} t={t} />
            ))}
          </ul>
        </section>
      )}
      <section className="dsh-auto-todo-card dsh-bot-card">
        <h2>{t('bot.approvals.pending')}</h2>
        {pending.length === 0 && <p className="dsh-auto-todo-empty">{t('bot.approvals.empty')}</p>}
        <ul className="dsh-bot-list">
          {pending.map(item => <ApprovalCard key={item.id} approval={item} actions={actions} now={now} t={t} />)}
        </ul>
      </section>
      {history.length > 0 && (
        <section className="dsh-auto-todo-card dsh-bot-card">
          <h2>{t('bot.approvals.history')}</h2>
          <ul className="dsh-bot-list">
            {history.map(item => (
              <li key={item.id} className="dsh-bot-history">
                <strong>{item.title}</strong>
                <span>{t(item.status === 'approved' ? 'bot.approvals.approved' : 'bot.approvals.rejected')}</span>
                {item.decisionNote && <p className="dsh-auto-todo-muted">{item.decisionNote}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}
    </section>
  )
}

function WaitingRow({ task, date, bot, actions, execution, now, t }: {
  task: Task
  date: string
  bot: BotState
  actions: BotActions
  execution?: ExecutionActions | undefined
  now: () => number
  t: Translate
}) {
  const run = getTaskRun(task, date)
  const status = useTaskRunStatus(run, execution)
  const queued = bot.approvals.some(item => item.status === 'pending' && item.taskId === task.id && item.date === date)
  const sessionId = run?.sessionId
  return (
    <li className="dsh-bot-task">
      <div className="dsh-bot-taskBody">
        <strong>{task.title}</strong>
        <TaskRunIndicator status={status} launchFailed={run?.status === 'failed'} t={t} showLabel />
      </div>
      {sessionId !== undefined && execution !== undefined && (
        <Button size="sm" variant="outline" onClick={() => { execution.open(sessionId) }}>{t('run.open')}</Button>
      )}
      {status === 'waiting' && (
        <Button size="sm" variant="primary" disabled={queued} onClick={() => {
          void actions.addApproval({
            title: task.title, summary: t('bot.approvals.waitingSummary'), kind: 'execution', taskId: task.id, date,
          }, now())
        }}>{queued ? t('bot.approvals.queued') : t('bot.approvals.add')}</Button>
      )}
    </li>
  )
}

function ApprovalCard({ approval, actions, now, t }: {
  approval: Approval
  actions: BotActions
  now: () => number
  t: Translate
}) {
  const [note, setNote] = useState('')
  return (
    <li className="dsh-bot-approval">
      <div>
        <strong>{approval.title}</strong>
        {approval.summary && <p>{approval.summary}</p>}
      </div>
      <label>{t('bot.approvals.note')}
        <Input value={note} onChange={event => { setNote(event.target.value) }} />
      </label>
      <div className="dsh-bot-approvalActions">
        <Button size="sm" variant="primary" onClick={() => { void actions.decideApproval(approval.id, 'approved', note, now()) }}>
          {t('bot.approvals.approve')}
        </Button>
        <Button size="sm" variant="outline" onClick={() => { void actions.decideApproval(approval.id, 'rejected', note, now()) }}>
          {t('bot.approvals.reject')}
        </Button>
      </div>
    </li>
  )
}
