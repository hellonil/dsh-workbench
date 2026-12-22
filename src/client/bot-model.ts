/**
 * Bot records: named assistant, OKRs with key results, and an approval queue.
 * Task todos stay on the shared board; this document only stores Bot-owned state.
 */

/** Schema generation. Any other value is discarded. */
export const BOT_VERSION = 1 as const

export type ApprovalKind = 'task' | 'execution' | 'okr' | 'custom'
export type ApprovalStatus = 'pending' | 'approved' | 'rejected'
export const APPROVAL_KINDS = ['task', 'execution', 'okr', 'custom'] as const
export const APPROVAL_STATUSES = ['pending', 'approved', 'rejected'] as const

/** One measurable result under an objective. */
export interface KeyResult {
  id: string
  title: string
  current: number
  target: number
  unit: string
}

/** One objective for a named period. */
export interface Okr {
  id: string
  period: string
  objective: string
  keyResults: KeyResult[]
  createdAt: number
}

/** One item waiting for a human decision, or already decided. */
export interface Approval {
  id: string
  title: string
  summary: string
  kind: ApprovalKind
  status: ApprovalStatus
  createdAt: number
  decidedAt?: number
  decisionNote?: string
  taskId?: string
  date?: string
}

/** Persisted Bot document. */
export interface BotState {
  version: typeof BOT_VERSION
  seq: number
  name: string
  okrs: Okr[]
  approvals: Approval[]
}

export interface OkrPatch {
  period?: string
  objective?: string
}

export interface KeyResultPatch {
  title?: string
  current?: number
  target?: number
  unit?: string
}

export interface ApprovalDraft {
  title: string
  summary: string
  kind: ApprovalKind
  taskId?: string
  date?: string
}

const MAX_NAME = 80
const MAX_TEXT = 500
const MAX_SUMMARY = 2000

function nextId(bot: BotState, prefix: string): string {
  bot.seq += 1
  return `${prefix}-${bot.seq}`
}

function clip(value: string, max: number): string {
  return value.trim().slice(0, max)
}

function finiteNumber(value: number): number {
  return Number.isFinite(value) ? value : 0
}

/** Empty Bot used on first launch. */
export function emptyBot(): BotState {
  return { version: BOT_VERSION, seq: 0, name: 'Bot', okrs: [], approvals: [] }
}

/** Current calendar quarter, for example `2026 Q4`. */
export function currentPeriod(now: number): string {
  const date = new Date(now)
  return `${date.getFullYear()} Q${Math.floor(date.getMonth() / 3) + 1}`
}

/** Completion ratio of one key result, from 0 to 1. */
export function keyResultProgress(result: KeyResult): number {
  if (result.target <= 0) return result.current > 0 ? 1 : 0
  return Math.min(1, Math.max(0, result.current / result.target))
}

/** Average key-result progress of one objective. Empty objectives stay at 0. */
export function okrProgress(okr: Okr): number {
  if (okr.keyResults.length === 0) return 0
  return okr.keyResults.reduce((sum, result) => sum + keyResultProgress(result), 0) / okr.keyResults.length
}

export function pendingApprovals(bot: BotState): Approval[] {
  return bot.approvals.filter(item => item.status === 'pending')
}

export function decidedApprovals(bot: BotState): Approval[] {
  return bot.approvals.filter(item => item.status !== 'pending')
    .toSorted((left, right) => (right.decidedAt ?? right.createdAt) - (left.decidedAt ?? left.createdAt))
}

export function isBotState(value: unknown): value is BotState {
  if (typeof value !== 'object' || value === null) return false
  const bot = value as BotState
  return bot.version === BOT_VERSION && typeof bot.seq === 'number' && typeof bot.name === 'string'
    && Array.isArray(bot.okrs) && Array.isArray(bot.approvals)
}

export function setBotName(bot: BotState, name: string): void {
  const next = clip(name, MAX_NAME)
  if (next) bot.name = next
}

export function addOkr(bot: BotState, period: string, objective: string, now: number): string | null {
  const title = clip(objective, MAX_TEXT)
  const span = clip(period, 40)
  if (!title || !span) return null
  const id = nextId(bot, 'okr')
  bot.okrs.unshift({ id, period: span, objective: title, keyResults: [], createdAt: now })
  return id
}

export function updateOkr(bot: BotState, id: string, patch: OkrPatch): void {
  const okr = bot.okrs.find(item => item.id === id)
  if (okr === undefined) return
  if (patch.period !== undefined) {
    const period = clip(patch.period, 40)
    if (period) okr.period = period
  }
  if (patch.objective !== undefined) {
    const objective = clip(patch.objective, MAX_TEXT)
    if (objective) okr.objective = objective
  }
}

export function deleteOkr(bot: BotState, id: string): void {
  bot.okrs = bot.okrs.filter(item => item.id !== id)
}

export function addKeyResult(bot: BotState, okrId: string, title: string, target: number, unit: string): string | null {
  const okr = bot.okrs.find(item => item.id === okrId)
  const text = clip(title, MAX_TEXT)
  if (okr === undefined || !text) return null
  const id = nextId(bot, 'kr')
  okr.keyResults.push({
    id, title: text, current: 0, target: Math.max(0, finiteNumber(target)), unit: clip(unit, 24),
  })
  return id
}

export function updateKeyResult(bot: BotState, okrId: string, keyResultId: string, patch: KeyResultPatch): void {
  const result = bot.okrs.find(item => item.id === okrId)?.keyResults.find(item => item.id === keyResultId)
  if (result === undefined) return
  if (patch.title !== undefined) {
    const title = clip(patch.title, MAX_TEXT)
    if (title) result.title = title
  }
  if (patch.current !== undefined) result.current = finiteNumber(patch.current)
  if (patch.target !== undefined) result.target = Math.max(0, finiteNumber(patch.target))
  if (patch.unit !== undefined) result.unit = clip(patch.unit, 24)
}

export function deleteKeyResult(bot: BotState, okrId: string, keyResultId: string): void {
  const okr = bot.okrs.find(item => item.id === okrId)
  if (okr === undefined) return
  okr.keyResults = okr.keyResults.filter(item => item.id !== keyResultId)
}

export function addApproval(bot: BotState, draft: ApprovalDraft, now: number): string | null {
  const title = clip(draft.title, MAX_TEXT)
  if (!title) return null
  if (draft.taskId && bot.approvals.some(item =>
    item.status === 'pending' && item.taskId === draft.taskId && item.date === draft.date && item.kind === draft.kind)) {
    return null
  }
  const id = nextId(bot, 'appr')
  const approval: Approval = {
    id, title, summary: clip(draft.summary, MAX_SUMMARY), kind: draft.kind, status: 'pending', createdAt: now,
  }
  if (draft.taskId) approval.taskId = draft.taskId
  if (draft.date) approval.date = draft.date
  bot.approvals.unshift(approval)
  return id
}

export function decideApproval(
  bot: BotState, id: string, status: Exclude<ApprovalStatus, 'pending'>, note: string, now: number,
): void {
  const approval = bot.approvals.find(item => item.id === id)
  if (approval === undefined || approval.status !== 'pending') return
  approval.status = status
  approval.decidedAt = now
  const decisionNote = clip(note, MAX_SUMMARY)
  if (decisionNote) approval.decisionNote = decisionNote
}

export function deleteApproval(bot: BotState, id: string): void {
  bot.approvals = bot.approvals.filter(item => item.id !== id)
}

/** Mutations the host and the in-memory store both apply. */
export const botActions = {
  setBotName, addOkr, updateOkr, deleteOkr, addKeyResult, updateKeyResult, deleteKeyResult,
  addApproval, decideApproval, deleteApproval,
}
