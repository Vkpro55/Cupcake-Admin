import type { UserStatus } from '@/types'
import { USER_STATUSES } from '@/utils/UserStatus'
import { StatusDot } from '../StatusDot/StatusDot.Component'
import { styles } from './StatusKey.Styles'

const STATUSES = Object.keys(USER_STATUSES) as UserStatus[]

export function StatusKey() {
  return (
    <div role="note" aria-label="Status colours" className={styles.root}>
      <span className={styles.title}>Status</span>
      {STATUSES.map((status) => (
        <span key={status} className={styles.item}>
          <StatusDot status={status} isDecorative />
          {USER_STATUSES[status].label}
        </span>
      ))}
    </div>
  )
}
