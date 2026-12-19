/**
 * Layer: organisms > StatusKey
 * Purpose: legend of the user status colours
 * Used by: Users, UserResults
 * TODO: none
 */

import type { UserStatus } from '@/types'
import { USER_STATUSES } from '@/utils/UserStatus'
import { StatusDot } from '../StatusDot/StatusDot.Component'
import { styles } from './StatusKey.Styles'

const STATUSES = Object.keys(USER_STATUSES) as UserStatus[]

/**
 * Legend under the toolbar: which dot colour means which user status.
 * @returns the legend; never null.
 * Gotcha: the dots are colour only, so each one sits next to its label; never show a dot alone.
 */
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
