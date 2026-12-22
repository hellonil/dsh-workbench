/**
 * Bot records: named assistant, OKRs with key results, and an approval queue.
 * Task todos stay on the shared board; this document only stores Bot-owned state.
 */
/** Schema generation. Any other value is discarded. */
export declare const BOT_VERSION: 1;
export type ApprovalKind = 'task' | 'execution' | 'okr' | 'custom';
export type ApprovalStatus = 'pending' | 'approved' | 'rejected';
export declare const APPROVAL_KINDS: readonly ["task", "execution", "okr", "custom"];
export declare const APPROVAL_STATUSES: readonly ["pending", "approved", "rejected"];
/** One measurable result under an objective. */
export interface KeyResult {
    id: string;
    title: string;
    current: number;
    target: number;
    unit: string;
}
/** One objective for a named period. */
export interface Okr {
    id: string;
    period: string;
    objective: string;
    keyResults: KeyResult[];
    createdAt: number;
}
/** One item waiting for a human decision, or already decided. */
export interface Approval {
    id: string;
    title: string;
    summary: string;
    kind: ApprovalKind;
    status: ApprovalStatus;
    createdAt: number;
    decidedAt?: number;
    decisionNote?: string;
    taskId?: string;
    date?: string;
}
/** Persisted Bot document. */
export interface BotState {
    version: typeof BOT_VERSION;
    seq: number;
    name: string;
    okrs: Okr[];
    approvals: Approval[];
}
export interface OkrPatch {
    period?: string;
    objective?: string;
}
export interface KeyResultPatch {
    title?: string;
    current?: number;
    target?: number;
    unit?: string;
}
export interface ApprovalDraft {
    title: string;
    summary: string;
    kind: ApprovalKind;
    taskId?: string;
    date?: string;
}
/** Empty Bot used on first launch. */
export declare function emptyBot(): BotState;
/** Current calendar quarter, for example `2026 Q4`. */
export declare function currentPeriod(now: number): string;
/** Completion ratio of one key result, from 0 to 1. */
export declare function keyResultProgress(result: KeyResult): number;
/** Average key-result progress of one objective. Empty objectives stay at 0. */
export declare function okrProgress(okr: Okr): number;
export declare function pendingApprovals(bot: BotState): Approval[];
export declare function decidedApprovals(bot: BotState): Approval[];
export declare function isBotState(value: unknown): value is BotState;
export declare function setBotName(bot: BotState, name: string): void;
export declare function addOkr(bot: BotState, period: string, objective: string, now: number): string | null;
export declare function updateOkr(bot: BotState, id: string, patch: OkrPatch): void;
export declare function deleteOkr(bot: BotState, id: string): void;
export declare function addKeyResult(bot: BotState, okrId: string, title: string, target: number, unit: string): string | null;
export declare function updateKeyResult(bot: BotState, okrId: string, keyResultId: string, patch: KeyResultPatch): void;
export declare function deleteKeyResult(bot: BotState, okrId: string, keyResultId: string): void;
export declare function addApproval(bot: BotState, draft: ApprovalDraft, now: number): string | null;
export declare function decideApproval(bot: BotState, id: string, status: Exclude<ApprovalStatus, 'pending'>, note: string, now: number): void;
export declare function deleteApproval(bot: BotState, id: string): void;
/** Mutations the host and the in-memory store both apply. */
export declare const botActions: {
    setBotName: typeof setBotName;
    addOkr: typeof addOkr;
    updateOkr: typeof updateOkr;
    deleteOkr: typeof deleteOkr;
    addKeyResult: typeof addKeyResult;
    updateKeyResult: typeof updateKeyResult;
    deleteKeyResult: typeof deleteKeyResult;
    addApproval: typeof addApproval;
    decideApproval: typeof decideApproval;
    deleteApproval: typeof deleteApproval;
};
