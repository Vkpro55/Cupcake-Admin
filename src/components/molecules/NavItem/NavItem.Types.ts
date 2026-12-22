import type { IconName } from '@/components/atoms'

export interface NavItemProps {
  /**
   * Where the link goes. It's active on this path and below (`/users` on `/users/42`, not
   * `/users-old`); the query string is ignored.
   */
  to: string
  /** The visible text and the link's only accessible name, so never ''. */
  label: string
  /** Decorative only: hidden from screen readers. */
  icon: IconName
}
