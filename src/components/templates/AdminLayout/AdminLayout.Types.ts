import type { ReactNode } from 'react'

export interface AdminLayoutProps {
  /** The left column, rendered as given; it sets its own width. */
  sidebar: ReactNode
  /** The page; scrolls with the window. It sits in the only <main>, so pages must not add another. */
  children: ReactNode
}
