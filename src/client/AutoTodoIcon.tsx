/** Workbench glyph shared by the main and right sidebars. */

import type { PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots'
import type {} from '@deepseek-ai/dsh-client-ui-sidebar/client'

/**
 * Draw the tasks glyph at the size the sidebar requests.
 * @param props - requested edge. The sidebar owns the accessible name.
 * @returns a decorative workbench icon.
 */
export function AutoTodoIcon({ size, className }: Pick<PropsRuntime<'sidebar.panellist'>, 'size'> & { className?: string }) {
  return (
    <svg width={size} height={size} className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="4" width="16" height="11" rx="2" stroke="currentColor" strokeWidth="1.7" />
      <path d="M10 4v11M4 18.5h16M7 18.5V21m10-2.5V21" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}
