import { mkdir, readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { hostModule } from './host-dependencies.ts'
import { z } from 'zod'
import { decodeBot } from './bot-validation.ts'
import { emptyBot, type BotState } from './client/bot-model.ts'

const { withFileLock, writeFileAtomic } = await hostModule<typeof import('@deepseek-ai/dsh-atomic-write')>('@deepseek-ai/dsh-atomic-write')

interface SavedBot {
  revision: number
  bot: BotState
}

const metadata = z.object({
  revision: z.number().int().positive(),
  bot: z.unknown(),
})

function snapshot(saved: SavedBot) {
  return { revision: saved.revision, bot: saved.bot }
}

/** One durable Bot document per profile. Writers share the board directory lock file. */
export class HostBot {
  readonly file: string

  constructor(profileDirectory: string) {
    this.file = join(profileDirectory, 'data', 'auto-todo', 'bot.json')
  }

  private async load(): Promise<SavedBot | null> {
    let text: string
    try {
      text = await readFile(this.file, 'utf8')
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') return null
      throw error
    }
    const parsed = metadata.parse(JSON.parse(text))
    return { revision: parsed.revision, bot: decodeBot(parsed.bot) }
  }

  private write(saved: SavedBot): Promise<void> {
    return writeFileAtomic(this.file, JSON.stringify(saved), { mode: 0o600, dirMode: 0o700 })
  }

  private async ensure(): Promise<SavedBot> {
    const current = await this.load()
    if (current !== null) return current
    const saved: SavedBot = { revision: 1, bot: emptyBot() }
    await this.write(saved)
    return saved
  }

  async getSnapshot(known: number) {
    await mkdir(dirname(this.file), { recursive: true, mode: 0o700 })
    return await withFileLock(this.file, async () => {
      const saved = await this.ensure()
      return saved.revision === known ? { revision: saved.revision } : snapshot(saved)
    })
  }

  async apply<T>(operation: (draft: BotState) => T) {
    await mkdir(dirname(this.file), { recursive: true, mode: 0o700 })
    return await withFileLock(this.file, async () => {
      const saved = await this.ensure()
      const bot = structuredClone(saved.bot)
      const result = operation(bot)
      bot.seq = Math.max(bot.seq, saved.bot.seq)
      const changed = JSON.stringify(bot) !== JSON.stringify(saved.bot)
      if (!changed) return { ...snapshot(saved), result }
      decodeBot(bot)
      const next = { revision: saved.revision + 1, bot }
      await this.write(next)
      return { ...snapshot(next), result }
    })
  }
}
