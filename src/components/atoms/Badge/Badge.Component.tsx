/**
 * Layer: atoms > Badge
 * Purpose: small outlined pill with a short label
 * Used by: SearchTypeSwitch, UserRow
 * TODO: none
 */

import { cx } from '@/utils/ClassNames'
import { styles } from './Badge.Styles'
import type { BadgeProps } from './Badge.Types'

/**
 * A small outlined pill with a short label.
 * @param tone - outline colour: neutral | violet | orange.
 * @param size - sm | md; sets text size and padding.
 * @param children - the label; keep it to a word or two, it never wraps nicely.
 * @returns a <span>; never null.
 * Gotcha: the text colour comes from the parent, so the same badge reads differently in
 * different places. To change it, colour the children.
 */
export function Badge({ tone, size, children }: BadgeProps) {
  return <span className={cx(styles.root, styles.tone[tone], styles.size[size])}>{children}</span>
}
