import { USER_STATUSES, type UserStatus } from '../../statuses'

interface StatusDotProps {
  status: UserStatus
  /** true when the status label already sits next to the dot, so screen readers skip the dot. */
  isDecorative: boolean
}

/**
 * The coloured dot for a user status.
 * @param status - which colour.
 * @param isDecorative - true: hidden from screen readers. false: announced, with a hover title.
 * @returns a <span>; never null.
 * Gotcha: colour alone is not enough; a non-decorative dot must not sit where its label is hidden.
 */
export function StatusDot({ status, isDecorative }: StatusDotProps) {
  const { label, dotClass } = USER_STATUSES[status]
  const className = `size-2 shrink-0 rounded-full ${dotClass}`
  if (isDecorative) return <span aria-hidden className={className} />
  return <span role="img" aria-label={label} title={label} className={className} />
}
