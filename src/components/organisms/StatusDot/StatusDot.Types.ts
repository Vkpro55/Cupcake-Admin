import type { UserStatus } from '@/types'

export interface StatusDotProps {
  status: UserStatus
  /** true: its label sits beside it, so screen readers skip it. false: announced, with a hover title. */
  isDecorative: boolean
}
