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
    // dvh: avoids content hiding under mobile browser bars
    <div className="flex min-h-dvh">
      {sidebar}
      {/* min-w-0: lets main shrink so wide content doesn't overflow the page */}
      <main className="min-w-0 flex-1 bg-canvas px-9 pt-8 pb-12">{children}</main>
    </div>
  )
}
