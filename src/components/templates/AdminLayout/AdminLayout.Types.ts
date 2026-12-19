import type { ReactNode } from 'react'

export interface AdminLayoutProps {
  /** The fixed-width column on the left. */
  sidebar: ReactNode
  /** The page; scrolls with the window. */
  children: ReactNode
}
