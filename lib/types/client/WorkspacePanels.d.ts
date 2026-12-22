import type { InjectFace, PropsLocale } from '@deepseek-ai/dsh-client-ui-slots';
import { type AutoTodoInjected } from './AutoTodoPage.tsx';
import { type BotInjected } from './BotPage.tsx';
import { type TodayMustInjected } from './TodayMust.tsx';
import type { WorkspaceBoard } from './workspace-board.ts';
import type { createWorkspaceBot } from './workspace-bot.ts';
export interface WorkspaceSyncInjected {
    activate: () => () => void;
    retrySync: WorkspaceBoard['retry'];
    hooks: {
        syncState: WorkspaceBoard['status'];
    };
}
export declare function WorkspaceMain({ activate, retrySync, useSyncState, ...props }: InjectFace<AutoTodoInjected & WorkspaceSyncInjected> & PropsLocale<'autoTodo'>): import("react").JSX.Element;
export interface BotSyncInjected {
    activate: () => () => void;
    retrySync: WorkspaceBoard['retry'];
    retryBot: ReturnType<typeof createWorkspaceBot>['retry'];
    hooks: {
        syncState: WorkspaceBoard['status'];
        botSync: ReturnType<typeof createWorkspaceBot>['status'];
    };
}
export declare function BotWorkspaceMain({ activate, retrySync, retryBot, useSyncState, useBotSync, ...props }: InjectFace<BotInjected & BotSyncInjected> & PropsLocale<'autoTodo'>): import("react").JSX.Element;
export declare function WorkspaceSidebar({ activate, retrySync, useSyncState, ...props }: InjectFace<TodayMustInjected & WorkspaceSyncInjected> & PropsLocale<'autoTodo'> & {
    sessionId?: string | undefined;
}): import("react").JSX.Element;
