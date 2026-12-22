import { tw } from '@/utils/ClassNames'
import type { UserStatus } from '@/types'

export const styles = tw({
  root: 'size-2 shrink-0 rounded-full',
  dot: {
    active: 'bg-status-active',
    pending: 'bg-status-pending',
    flagged: 'bg-status-flagged',
    suspended: 'bg-status-suspended',
    banned: 'bg-status-banned',
  } satisfies Record<UserStatus, string>,
})
