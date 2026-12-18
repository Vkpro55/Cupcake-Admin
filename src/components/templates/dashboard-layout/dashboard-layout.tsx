import { styles } from './dashboard-layout.styles'
import type { DashboardLayoutProps } from './dashboard-layout.types'

/**
 * The app shell: sidebar on the left, the page in a padded main area on the right.
 * @param sidebar - rendered as given; it sets its own width.
 * @param children - the page, inside <main>.
 * @returns the shell; never null.
 * Gotcha: renders the only <main> on the screen; pages must not add another.
 */
export function DashboardLayout({ sidebar, children }: DashboardLayoutProps) {
  return (
    <div className={styles.root}>
      {sidebar}
      <main className={styles.main}>{children}</main>
    </div>
  )
}
