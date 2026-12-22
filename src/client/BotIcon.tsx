/** Bot glyph for the left sidebar panel list. */

import type { PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots'
import type {} from '@deepseek-ai/dsh-client-ui-sidebar/client'

/**
 * Draw the Bot glyph at the size the sidebar requests.
 * @param props - requested edge. The sidebar owns the accessible name.
 * @returns a decorative Bot icon.
 */
export function BotIcon({ size, className }: Pick<PropsRuntime<'sidebar.panellist'>, 'size'> & { className?: string }) {
  return (
    <svg width={size} height={size} className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="5" y="8" width="14" height="11" rx="3" stroke="currentColor" strokeWidth="1.7" />
      <path d="M12 4v4M9 13h.01M15 13h.01M9.5 16.5h5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M5 12H3.5M20.5 12H19" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}
