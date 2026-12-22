/** Bot OKR progress, approval queue, and dictionary coverage. */

import { describe, expect, it } from 'vitest'
import {
  addApproval, addKeyResult, addOkr, currentPeriod, decideApproval, deleteOkr, emptyBot,
  keyResultProgress, okrProgress, pendingApprovals, setBotName, updateKeyResult,
} from '../src/client/bot-model.ts'
import { decodeBot, decodeBotCommand } from '../src/bot-validation.ts'
import { createBotStore } from '../src/client/bot-store.ts'

const NOW = Date.parse('2026-12-22T08:00:00Z')

describe('bot model', () => {
  it('starts empty and names the current quarter', () => {
    const bot = emptyBot()
    expect(bot).toEqual({ version: 1, seq: 0, name: 'Bot', okrs: [], approvals: [] })
    expect(currentPeriod(NOW)).toBe('2026 Q4')
    setBotName(bot, '  规划助手  ')
    expect(bot.name).toBe('规划助手')
  })

  it('tracks OKR progress from key results', () => {
    const bot = emptyBot()
    const okrId = addOkr(bot, '2026 Q4', '把工作台做成可执行的助手', NOW)!
    expect(okrProgress(bot.okrs[0]!)).toBe(0)
    const krId = addKeyResult(bot, okrId, '完成审批队列', 10, '项')!
    updateKeyResult(bot, okrId, krId, { current: 4 })
    expect(keyResultProgress(bot.okrs[0]!.keyResults[0]!)).toBe(0.4)
    expect(okrProgress(bot.okrs[0]!)).toBe(0.4)
    deleteOkr(bot, okrId)
    expect(bot.okrs).toEqual([])
  })

  it('queues approvals once per waiting task and records the decision', () => {
    const bot = emptyBot()
    const first = addApproval(bot, {
      title: '发布说明', summary: '请确认', kind: 'execution', taskId: 'task-1', date: '2026-12-22',
    }, NOW)!
    expect(addApproval(bot, {
      title: '发布说明', summary: '重复', kind: 'execution', taskId: 'task-1', date: '2026-12-22',
    }, NOW + 1)).toBeNull()
    expect(pendingApprovals(bot)).toHaveLength(1)
    decideApproval(bot, first, 'approved', '可以继续', NOW + 2)
    expect(pendingApprovals(bot)).toHaveLength(0)
    expect(bot.approvals[0]).toMatchObject({ status: 'approved', decisionNote: '可以继续' })
  })

  it('rejects a stored bot with duplicate ids and applies a validated command', () => {
    const bot = emptyBot()
    addOkr(bot, '2026 Q4', '目标', NOW)
    expect(decodeBot(bot).okrs).toHaveLength(1)
    expect(() => decodeBot({ ...bot, okrs: [bot.okrs[0], bot.okrs[0]] })).toThrow(/Duplicate/)
    const draft = emptyBot()
    const command = decodeBotCommand(JSON.stringify({ name: 'addOkr', args: ['2026 Q4', '目标', NOW] }))
    expect(command.apply(draft)).toBe('okr-1')
    expect(draft.okrs[0]?.objective).toBe('目标')
  })

  it('writes through the in-memory Bot store', () => {
    const instance = createBotStore().create('bot-spec')
    instance.actions.addOkr('2026 Q4', '目标', NOW)
    expect(instance.getSnapshot().okrs[0]?.objective).toBe('目标')
  })
})
