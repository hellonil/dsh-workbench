import { type BotState } from './client/bot-model.ts';
/** One durable Bot document per profile. Writers share the board directory lock file. */
export declare class HostBot {
    readonly file: string;
    constructor(profileDirectory: string);
    private load;
    private write;
    private ensure;
    getSnapshot(known: number): Promise<{
        revision: number;
        bot: BotState;
    } | {
        revision: number;
    }>;
    apply<T>(operation: (draft: BotState) => T): Promise<{
        result: T;
        revision: number;
        bot: BotState;
    }>;
}
