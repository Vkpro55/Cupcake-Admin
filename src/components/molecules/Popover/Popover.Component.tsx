/**
 * Layer: molecules > Popover
 * Purpose: a native popover placed under its anchor
 * Used by: FilterButton, RowActions
 * TODO: none
 */

import { cx } from '@/utils/ClassNames'
import { styles } from './Popover.Styles'
import type { PopoverProps } from './Popover.Types'

/**
 * A native popover (popover="auto") placed under its anchor. The caller fills it and gives it
 * its role and accessible name; every other prop (role, aria-*, tabIndex, onToggle) goes to the
 * <div>.
 * @param id - the trigger's popoverTarget points here.
 * @param anchor - the trigger's anchor-name; each trigger needs its own.
 * @param variant - panel | menu; sets width, padding, gap and shadow.
 * @returns the popover <div>, hidden until opened; never null.
 * Gotcha: the browser closes it on Esc, an outside click, or when another auto popover opens.
 * It does not move focus inside; a caller that needs that does it in onToggle (with tabIndex -1).
 */
export function Popover({ id, anchor, variant, children, ...rest }: PopoverProps) {
  return (
    <div
      id={id}
      popover="auto"
      style={{ positionAnchor: anchor }}
      className={cx(styles.root, styles.variant[variant])}
      {...rest}
    >
      {children}
    </div>
  )
}
