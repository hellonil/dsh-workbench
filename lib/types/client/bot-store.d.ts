/** Bot actions shared by the in-memory fixture and the workspace client. */
import { type BakedActions, type ObservableSnapshot } from '@deepseek-ai/dsh-client-store';
import { botActions, type BotState } from './bot-model.ts';
type LocalActions = BakedActions<BotState, typeof botActions>;
type CreateAction = 'addOkr' | 'addKeyResult' | 'addApproval';
export declare function isBotCreateAction(name: keyof LocalActions): name is CreateAction;
/** Both in-memory and workspace actions support the same UI call sites. */
export type BotActions = {
    [Name in keyof LocalActions]: (...args: Parameters<LocalActions[Name]>) => Name extends CreateAction ? string | null | Promise<string | null> : void | Promise<void>;
};
export interface BotStore extends ObservableSnapshot<BotState> {
    actions: BotActions;
}
/** Create a standalone Bot store for components and tests. */
export declare function createBotStore(): {
    create(scopeKey?: string): {
        actions: {
            addOkr(period: string, objective: string, now: number): string | null;
            addKeyResult(okrId: string, title: string, target: number, unit: string): string | null;
            addApproval(draft: import("./bot-model.ts").ApprovalDraft, now: number): string | null;
            setBotName: (name: string) => void;
            updateOkr: (id: string, patch: import("./bot-model.ts").OkrPatch) => void;
            deleteOkr: (id: string) => void;
            updateKeyResult: (okrId: string, keyResultId: string, patch: import("./bot-model.ts").KeyResultPatch) => void;
            deleteKeyResult: (okrId: string, keyResultId: string) => void;
            decideApproval: (id: string, status: "approved" | "rejected", note: string, now: number) => void;
            deleteApproval: (id: string) => void;
        };
        store: import("@deepseek-ai/dsh-client-store").SnapshotStore<BotState>;
        getSnapshot(): BotState;
        subscribe(fn: () => void): () => void;
        clearPersisted(): void;
    };
    spec: import("@deepseek-ai/dsh-client-store").StoreSpec<BotState, {
        setBotName: typeof import("./bot-model.ts").setBotName;
        addOkr: typeof import("./bot-model.ts").addOkr;
        updateOkr: typeof import("./bot-model.ts").updateOkr;
        deleteOkr: typeof import("./bot-model.ts").deleteOkr;
        addKeyResult: typeof import("./bot-model.ts").addKeyResult;
        updateKeyResult: typeof import("./bot-model.ts").updateKeyResult;
        deleteKeyResult: typeof import("./bot-model.ts").deleteKeyResult;
        addApproval: typeof import("./bot-model.ts").addApproval;
        decideApproval: typeof import("./bot-model.ts").decideApproval;
        deleteApproval: typeof import("./bot-model.ts").deleteApproval;
    }>;
};
export {};
