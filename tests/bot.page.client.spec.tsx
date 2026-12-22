// @vitest-environment jsdom
/** The Bot page edits OKRs, shows board tasks, and decides the approval queue. */

import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { useEffect, useState } from 'react'
import { afterEach, describe, expect, it } from 'vitest'
import { BotPage } from '../src/client/BotPage.tsx'
import { createBotStore } from '../src/client/bot-store.ts'
import { createBoardStore } from '../src/client/board-store.ts'
import { isoDate } from '../src/client/board-model.ts'
import { zh, type AutoTodoKey } from '../src/client/locales.ts'

const NOW = new Date(2026, 11, 22, 15, 0, 0).getTime()

function text(key: AutoTodoKey, params?: Record<string, string | number>): string {
  let value: string = zh[key]
  if (params !== undefined) {
    for (const [name, replacement] of Object.entries(params)) value = value.replaceAll(`{${name}}`, String(replacement))
  }
  return value
}

function mount() {
  const bot = createBotStore().create('bot-page')
  const board = createBoardStore().create('bot-page-board')
  board.actions.setViewedDate(isoDate(NOW))
  board.actions.addTask('must', '写发布说明', isoDate(NOW), [], NOW)
  function View() {
    const [, bump] = useState(0)
    useEffect(() => {
      const refresh = () => { bump(value => value + 1) }
      const stopBot = bot.subscribe(refresh)
      const stopBoard = board.subscribe(refresh)
      return () => { stopBot(); stopBoard() }
    }, [])
    return <BotPage
      useBot={(() => bot.getSnapshot()) as never}
      useBoard={(() => board.getSnapshot()) as never}
      botActions={bot.actions}
      boardActions={board.actions}
      now={() => NOW}
      t={text as never}
    />
  }
  return { bot, board, view: render(<View />) }
}

afterEach(() => { cleanup() })

describe('bot page', () => {
  it('adds an objective and a key result', () => {
    mount()
    fireEvent.change(screen.getByLabelText(zh['bot.okr.objective']), { target: { value: '完成 Bot 面板' } })
    fireEvent.click(screen.getByRole('button', { name: zh['bot.okr.add'] }))
    expect(screen.getByRole('heading', { name: '完成 Bot 面板' })).toBeTruthy()
    fireEvent.change(screen.getByLabelText(zh['bot.okr.krTitle']), { target: { value: '接通审批队列' } })
    fireEvent.click(screen.getByRole('button', { name: zh['bot.okr.krAdd'] }))
    expect(screen.getByText('接通审批队列')).toBeTruthy()
    fireEvent.change(screen.getByLabelText(zh['bot.okr.current']), { target: { value: '40' } })
    expect(screen.getByText(zh['bot.okr.progress'].replace('{percent}', '40'))).toBeTruthy()
  })

  it('lists today\'s tasks and their completion', () => {
    const { board } = mount()
    fireEvent.click(screen.getByRole('button', { name: zh['bot.nav.tasks'] }))
    expect(screen.getByText('写发布说明')).toBeTruthy()
    fireEvent.click(screen.getByRole('checkbox', { name: '写发布说明' }))
    expect(board.getSnapshot().tasks[0]?.completedDates).toContain(isoDate(NOW))
  })

  it('queues and approves an item', () => {
    mount()
    fireEvent.click(screen.getByRole('button', { name: zh['bot.nav.approvals'] }))
    fireEvent.change(screen.getByLabelText(zh['bot.approvals.title']), { target: { value: '合并发布说明' } })
    fireEvent.click(screen.getByRole('button', { name: zh['bot.approvals.add'] }))
    expect(screen.getByText('合并发布说明')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: zh['bot.approvals.approve'] }))
    expect(screen.getByText(zh['bot.approvals.approved'])).toBeTruthy()
  })
})
