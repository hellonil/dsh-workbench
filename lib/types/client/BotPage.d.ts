/**
 * Bot panel: OKR, board todos with execution progress, and the approval queue.
 */
import type { HostObservable, InjectFace, PropsLocale } from '@deepseek-ai/dsh-client-ui-slots';
import { type BotState } from './bot-model.ts';
import type { BotActions } from './bot-store.ts';
import { type Board } from './board-model.ts';
import type { BoardActions } from './board-store.ts';
import type { ExecutionActions } from './execution-actions.ts';
/** Services injected into the Bot panel. */
export interface BotInjected {
    now: () => number;
    botActions: BotActions;
    boardActions: Pick<BoardActions, 'setCompleted'>;
    execution?: ExecutionActions | undefined;
    hooks: {
        bot: HostObservable<BotState>;
        board: HostObservable<Board>;
    };
}
export type BotPageProps = InjectFace<BotInjected> & PropsLocale<'autoTodo'>;
/**
 * Render the Bot panel.
 * @param props - Bot store, board store, clock, and copy.
 * @returns the OKR, tasks, or approvals page.
 */
export declare function BotPage({ useBot, useBoard, botActions, boardActions, execution, now, t, }: BotPageProps): import("react").JSX.Element;
