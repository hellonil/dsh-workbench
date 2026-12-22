/** Bot glyph for the left sidebar panel list. */
import type { PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots';
/**
 * Draw the Bot glyph at the size the sidebar requests.
 * @param props - requested edge. The sidebar owns the accessible name.
 * @returns a decorative Bot icon.
 */
export declare function BotIcon({ size, className }: Pick<PropsRuntime<'sidebar.panellist'>, 'size'> & {
    className?: string;
}): import("react").JSX.Element;
