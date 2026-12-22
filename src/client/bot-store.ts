/** Bot actions shared by the in-memory fixture and the workspace client. */
import { defineStore, type BakedActions, type ObservableSnapshot } from '@deepseek-ai/dsh-client-store'
import { botActions, emptyBot, type BotState } from './bot-model.ts'

type LocalActions = BakedActions<BotState, typeof botActions>
type CreateAction = 'addOkr' | 'addKeyResult' | 'addApproval'

export function isBotCreateAction(name: keyof LocalActions): name is CreateAction {
  return name === 'addOkr' || name === 'addKeyResult' || name === 'addApproval'
}

/** Both in-memory and workspace actions support the same UI call sites. */
export type BotActions = {
  [Name in keyof LocalActions]: (...args: Parameters<LocalActions[Name]>) =>
    Name extends CreateAction ? string | null | Promise<string | null> : void | Promise<void>
}

export interface BotStore extends ObservableSnapshot<BotState> {
  actions: BotActions
}

/** Create a standalone Bot store for components and tests. */
export function createBotStore() {
  const handle = defineStore({
    init: () => emptyBot(),
    actions: botActions,
  })
  return {
    ...handle,
    create(scopeKey?: string) {
      const instance = handle.create(scopeKey)
      return {
        ...instance,
        actions: {
          ...instance.actions,
          addOkr(...args: Parameters<LocalActions['addOkr']>): string | null {
            let id: string | null = null
            instance.store.update(draft => { id = botActions.addOkr(draft, ...args) })
            return id
          },
          addKeyResult(...args: Parameters<LocalActions['addKeyResult']>): string | null {
            let id: string | null = null
            instance.store.update(draft => { id = botActions.addKeyResult(draft, ...args) })
            return id
          },
          addApproval(...args: Parameters<LocalActions['addApproval']>): string | null {
            let id: string | null = null
            instance.store.update(draft => { id = botActions.addApproval(draft, ...args) })
            return id
          },
        },
      }
    },
  }
}
