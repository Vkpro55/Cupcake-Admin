import type { ReactNode } from 'react'

export interface PanelProps {
  'aria-label': string
  /** Top strip, above a divider. The strip adds the side padding; its content must not add more. */
  header: ReactNode
  /** stack (default): header items in a column. bar: one wrapping row, ends pushed apart. */
  headerLayout?: 'stack' | 'bar'
  /** The body, edge to edge: no padding of its own. */
  children: ReactNode
  /** Bottom strip; leave it out for no footer. Adds its own side padding, like the header. */
  footer?: ReactNode
  /** plain (default): padding only. note: grey strip with a top divider and muted text. */
  footerTone?: 'plain' | 'note'
}
