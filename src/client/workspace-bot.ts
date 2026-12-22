/** Workspace Bot transport and one revisioned client view. */
import { createSnapshotStore } from '@deepseek-ai/dsh-client-store'
import { botActions, emptyBot, isBotState, type BotState } from './bot-model.ts'
import { isBotCreateAction, type BotActions, type BotStore } from './bot-store.ts'

export interface BotRemote {
  snapshot(revision: number): Promise<string>
  apply(operation: string): Promise<string>
}

type BotPayload = {
  revision: number
  bot?: BotState
  result?: unknown
}

type LoadState = 'loading' | 'ready' | 'loadFailed'
type SyncState = {
  load: LoadState
  hasBot: boolean
  saveFailed: boolean
}

type ActionName = keyof BotActions
type PendingWrite = {
  name: ActionName
  json: string
  resolve: (result: unknown) => void
  reject: (error: unknown) => void
}

const FAST_POLL = 1_000
const MAX_POLL = 10_000
const HIDDEN_POLL = 30_000

function decode(json: string): BotPayload | null {
  const payload = JSON.parse(json) as BotPayload | null
  if (payload === null) return null
  if (!Number.isSafeInteger(payload.revision) || payload.revision < 0 ||
      (payload.bot !== undefined && !isBotState(payload.bot))) {
    throw new Error('Invalid workbench bot snapshot')
  }
  return payload
}

/** The Bot panel subscribes to the host document. */
export function createWorkspaceBot(remote: BotRemote) {
  let authoritative = emptyBot()
  const store = createSnapshotStore(authoritative)
  const status = createSnapshotStore<SyncState>({ load: 'loading', hasBot: false, saveFailed: false })
  let revision = -1
  let viewers = 0
  let disposed = false
  let timer: ReturnType<typeof setTimeout> | undefined
  let pollDelay = FAST_POLL
  let reading: Promise<boolean> | undefined
  let currentWrite: PendingWrite | undefined
  const writes: PendingWrite[] = []

  function accept(nextRevision: number, nextBot: BotState): boolean {
    if (nextRevision <= revision) return false
    revision = nextRevision
    authoritative = nextBot
    store.set(authoritative)
    return true
  }

  function markReady(): void {
    status.update(draft => { draft.hasBot = true; draft.load = 'ready' })
  }

  function clearTimer(): void {
    if (timer === undefined) return
    clearTimeout(timer)
    timer = undefined
  }

  function schedule(): void {
    clearTimer()
    if (disposed || viewers === 0) return
    const hidden = typeof document !== 'undefined' && document.visibilityState === 'hidden'
    timer = setTimeout(() => { void refresh() }, hidden ? HIDDEN_POLL : pollDelay)
  }

  async function pull(): Promise<boolean> {
    try {
      const payload = decode(await remote.snapshot(revision))
      if (disposed || payload === null) return false
      if (payload.bot !== undefined) accept(payload.revision, payload.bot)
      else if (payload.revision > revision) revision = payload.revision
      markReady()
      status.update(draft => { draft.saveFailed = false })
      pollDelay = FAST_POLL
      return true
    } catch {
      if (!disposed && !status.getSnapshot().hasBot) status.update(draft => { draft.load = 'loadFailed' })
      pollDelay = Math.min(MAX_POLL, pollDelay * 2)
      return false
    }
  }

  async function refresh(): Promise<void> {
    if (disposed) return
    reading ??= pull().finally(() => { reading = undefined })
    await reading
    schedule()
  }

  async function flush(): Promise<void> {
    if (currentWrite !== undefined || disposed) return
    const next = writes.shift()
    if (next === undefined) return
    currentWrite = next
    try {
      const payload = decode(await remote.apply(next.json))
      if (payload?.bot !== undefined) accept(payload.revision, payload.bot)
      next.resolve(payload?.result ?? null)
      status.update(draft => { draft.saveFailed = false })
    } catch (error) {
      next.reject(error)
      status.update(draft => { draft.saveFailed = true })
    } finally {
      currentWrite = undefined
      void flush()
      void refresh()
    }
  }

  function enqueue(name: ActionName, args: unknown[]): Promise<unknown> {
    return new Promise((resolve, reject) => {
      writes.push({ name, json: JSON.stringify({ name, args }), resolve, reject })
      void flush()
    })
  }

  const actions = Object.fromEntries((Object.keys(botActions) as ActionName[]).map(name => [
    name,
    (...args: unknown[]) => enqueue(name, args).then(result => isBotCreateAction(name) ? result as string | null : undefined),
  ])) as BotActions

  const botStore: BotStore = {
    getSnapshot: () => store.getSnapshot(),
    subscribe: listener => store.subscribe(listener),
    actions,
  }

  return {
    store: botStore,
    status,
    attach() {
      viewers += 1
      void refresh()
      return () => {
        viewers = Math.max(0, viewers - 1)
        if (viewers === 0) clearTimer()
      }
    },
    async retry() {
      status.update(draft => { if (!draft.hasBot) draft.load = 'loading' })
      await refresh()
    },
    dispose() {
      disposed = true
      clearTimer()
      for (const write of writes) write.reject(new Error('Bot store disposed'))
      writes.length = 0
    },
  }
}
