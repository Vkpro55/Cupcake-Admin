import type { ReactNode } from 'react'

export interface DashboardLayoutProps {
  /** The fixed-width column on the left. */
  sidebar: ReactNode
  /** The page; scrolls with the window. */
  children: ReactNode
}
