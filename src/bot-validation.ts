import { z } from 'zod'
import {
  APPROVAL_KINDS, APPROVAL_STATUSES, BOT_VERSION, botActions, type ApprovalDraft, type BotState,
} from './client/bot-model.ts'

const id = z.string().min(1).max(80)
const count = z.number().int().nonnegative()
const finite = z.number().finite()
const text = z.string().max(2000)
const kind = z.enum(APPROVAL_KINDS)
const status = z.enum(APPROVAL_STATUSES)

const keyResult = z.object({
  id, title: z.string(), current: finite, target: finite, unit: z.string(),
})
const okr = z.object({
  id, period: z.string(), objective: z.string(), keyResults: z.array(keyResult), createdAt: count,
})
const approval = z.object({
  id, title: z.string(), summary: z.string(), kind, status, createdAt: count,
  decidedAt: count.optional(), decisionNote: z.string().optional(), taskId: id.optional(), date: z.iso.date().optional(),
})
const bot = z.object({
  version: z.literal(BOT_VERSION), seq: count, name: z.string(), okrs: z.array(okr), approvals: z.array(approval),
})

const argumentsByAction = {
  setBotName: z.tuple([z.string()]),
  addOkr: z.tuple([z.string(), z.string(), count.max(8_640_000_000_000_000)]),
  updateOkr: z.tuple([id, z.strictObject({ period: z.string().optional(), objective: z.string().optional() })]),
  deleteOkr: z.tuple([id]),
  addKeyResult: z.tuple([id, z.string(), finite, z.string()]),
  updateKeyResult: z.tuple([id, id, z.strictObject({
    title: z.string().optional(), current: finite.optional(), target: finite.optional(), unit: z.string().optional(),
  })]),
  deleteKeyResult: z.tuple([id, id]),
  addApproval: z.tuple([z.strictObject({
    title: z.string(), summary: z.string(), kind, taskId: id.optional(), date: z.iso.date().optional(),
  }), count.max(8_640_000_000_000_000)]),
  decideApproval: z.tuple([id, z.enum(['approved', 'rejected']), text, count.max(8_640_000_000_000_000)]),
  deleteApproval: z.tuple([id]),
} satisfies Record<keyof typeof botActions, z.ZodType>

const operation = z.strictObject({
  name: z.enum(Object.keys(argumentsByAction) as (keyof typeof botActions)[]),
  args: z.array(z.unknown()),
})

/** Parse a stored Bot document and reject duplicate ids. */
export function decodeBot(value: unknown): BotState {
  const parsed = bot.parse(value) as BotState
  const collections = [parsed.okrs, parsed.approvals, ...parsed.okrs.map(item => item.keyResults)]
  for (const entities of collections) {
    if (new Set(entities.map(item => item.id)).size !== entities.length) throw new Error('Duplicate IDs in the bot')
  }
  return parsed
}

/** Parse one Bot mutation before acquiring the write lock. */
export function decodeBotCommand(json: string) {
  const { name, args } = operation.parse(JSON.parse(json))
  const validated = argumentsByAction[name].parse(args)
  return {
    name, args: validated,
    apply: (draft: BotState) => Reflect.apply(botActions[name], undefined, [draft, ...validated]) as string | null | void,
  }
}

export type { ApprovalDraft }
