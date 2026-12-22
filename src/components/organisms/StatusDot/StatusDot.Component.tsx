import { cx } from '@/utils/ClassNames'
import { USER_STATUSES } from '@/utils/UserStatus'
import { styles } from './StatusDot.Styles'
import type { StatusDotProps } from './StatusDot.Types'

export function StatusDot({ status, isDecorative }: StatusDotProps) {
  const { label } = USER_STATUSES[status]
  const className = cx(styles.root, styles.dot[status])
  if (isDecorative) return <span aria-hidden className={className} />
  return <span role="img" aria-label={label} title={label} className={className} />
}
