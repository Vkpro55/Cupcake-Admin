import { USER_STATUSES, type UserStatus } from '../../statuses'
import { StatusDot } from '../status-dot'

const STATUSES = Object.keys(USER_STATUSES) as UserStatus[]

/**
 * Legend under the toolbar: which dot colour means which user status.
 * @returns the legend; never null.
 * Gotcha: the dots are colour only, so each one sits next to its label; never show a dot alone.
 */
export function StatusKey() {
  return (
    <div
      role="note"
      aria-label="Status colours"
      className="flex flex-wrap items-center gap-x-4.5 gap-y-2 border-b border-line-subtle px-4.5 py-2.5 text-xs text-fg-secondary"
    >
      <span className="text-fg-muted">Status</span>
      {STATUSES.map((status) => (
        <span key={status} className="inline-flex items-center gap-1.5">
          <StatusDot status={status} isDecorative />
          {USER_STATUSES[status].label}
        </span>
      ))}
    </div>
  )
}
