import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { describe, expect, it, onTestFinished } from 'vitest'
import { HostBot } from '../src/host-bot.ts'
import { addOkr, emptyBot } from '../src/client/bot-model.ts'

async function setup() {
  const directory = await mkdtemp(join(tmpdir(), 'workbench-bot-'))
  onTestFinished(async () => { await rm(directory, { recursive: true, force: true }) })
  return { directory, bot: new HostBot(directory) }
}

describe('host bot', () => {
  it('creates an empty document and persists OKR edits', async () => {
    const { directory, bot } = await setup()
    const first = await bot.getSnapshot(-1)
    expect(first).toEqual({ revision: 1, bot: emptyBot() })
    expect(await bot.getSnapshot(1)).toEqual({ revision: 1 })
    const saved = await bot.apply(draft => addOkr(draft, '2026 Q4', '完成 Bot 面板', 1))
    expect(saved.revision).toBe(2)
    expect(saved.bot.okrs[0]?.objective).toBe('完成 Bot 面板')
    const disk = JSON.parse(await readFile(join(directory, 'data', 'auto-todo', 'bot.json'), 'utf8')) as { revision: number }
    expect(disk.revision).toBe(2)
  })
})
