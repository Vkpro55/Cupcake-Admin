// Tokens only. No hex, no arbitrary values.
import { tw } from '@/utils/ClassNames'
import type { UserStatus } from '@/utils/UserStatus'

export const styles = tw({
  root: 'size-2 shrink-0 rounded-full',
  // Full class names, not `bg-status-${id}`: Tailwind only generates classes it finds written out.
  dot: {
    active: 'bg-status-active',
    pending: 'bg-status-pending',
    flagged: 'bg-status-flagged',
    suspended: 'bg-status-suspended',
    banned: 'bg-status-banned',
  } satisfies Record<UserStatus, string>,
})
