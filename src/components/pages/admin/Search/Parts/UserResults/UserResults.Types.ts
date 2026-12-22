import type { User } from '@/types'

export interface UserResultsProps {
  /** The matches; only the first RESULT_CAP render. */
  users: User[]
}
