import type { UserStatus } from '@/utils/UserStatus'

export interface StatusDotProps {
  status: UserStatus
  /** true when the status label already sits next to the dot, so screen readers skip the dot. */
  isDecorative: boolean
}
