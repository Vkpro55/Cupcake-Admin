import type { User } from '@/types'

export interface UsersTableProps {
  /** Rows, in order. An empty list renders the header alone. */
  users: User[]
}
