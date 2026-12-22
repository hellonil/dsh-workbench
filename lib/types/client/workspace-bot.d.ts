import { type BotStore } from './bot-store.ts';
export interface BotRemote {
    snapshot(revision: number): Promise<string>;
    apply(operation: string): Promise<string>;
}
type LoadState = 'loading' | 'ready' | 'loadFailed';
type SyncState = {
    load: LoadState;
    hasBot: boolean;
    saveFailed: boolean;
};
/** The Bot panel subscribes to the host document. */
export declare function createWorkspaceBot(remote: BotRemote): {
    store: BotStore;
    status: import("@deepseek-ai/dsh-client-store").SnapshotStore<SyncState>;
    attach(): () => void;
    retry(): Promise<void>;
    dispose(): void;
};
export {};
