import { cx } from '@/utils/ClassNames'
import { styles } from './Badge.Styles'
import type { BadgeProps } from './Badge.Types'

export function Badge({ tone, size, children }: BadgeProps) {
  return <span className={cx(styles.root, styles.tone[tone], styles.size[size])}>{children}</span>
}
