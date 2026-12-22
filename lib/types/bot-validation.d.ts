import { type ApprovalDraft, type BotState } from './client/bot-model.ts';
/** Parse a stored Bot document and reject duplicate ids. */
export declare function decodeBot(value: unknown): BotState;
/** Parse one Bot mutation before acquiring the write lock. */
export declare function decodeBotCommand(json: string): {
    name: "setBotName" | "addOkr" | "updateOkr" | "deleteOkr" | "addKeyResult" | "updateKeyResult" | "deleteKeyResult" | "addApproval" | "decideApproval" | "deleteApproval";
    args: [string, string] | [string] | [string, string, number] | [string, {
        period?: string | undefined;
        objective?: string | undefined;
    }] | [string, string, number, string] | [string, string, {
        title?: string | undefined;
        current?: number | undefined;
        target?: number | undefined;
        unit?: string | undefined;
    }] | [{
        title: string;
        summary: string;
        kind: "task" | "custom" | "execution" | "okr";
        taskId?: string | undefined;
        date?: string | undefined;
    }, number] | [string, "approved" | "rejected", string, number];
    apply: (draft: BotState) => string | null | void;
};
export type { ApprovalDraft };
