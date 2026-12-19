/**
 * Layer: templates > AdminLayout
 * Purpose: shell with a fixed sidebar column and the page beside it
 * Used by: RootLayout
 * TODO: none
 */

import { styles } from './AdminLayout.Styles'
import type { AdminLayoutProps } from './AdminLayout.Types'

/**
 * The app shell: sidebar on the left, the page in a padded main area on the right.
 * @param sidebar - rendered as given; it sets its own width.
 * @param children - the page, inside <main>.
 * @returns the shell; never null.
 * Gotcha: renders the only <main> on the screen; pages must not add another.
 */
export function AdminLayout({ sidebar, children }: AdminLayoutProps) {
  return (
    <div className={styles.root}>
      {sidebar}
      <main className={styles.main}>{children}</main>
    </div>
  )
}
