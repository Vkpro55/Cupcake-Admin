import { cx } from '@/utils/ClassNames'
import { styles } from './Popover.Styles'
import type { PopoverProps } from './Popover.Types'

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
