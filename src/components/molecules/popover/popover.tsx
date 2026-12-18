import { cx } from '@/utils/class-names'
import type { PopoverProps } from './popover.types'

// open:flex, not flex: a plain display class would override the browser's hidden state.
const BASE =
  'popover-below flex-col rounded-md border border-line bg-surface text-left text-fg open:flex focus-visible:shadow-popover'

const VARIANT_CLASSES: Record<PopoverProps['variant'], string> = {
  panel: 'w-popover gap-3 px-4 py-3.5 shadow-popover',
  menu: 'w-52.5 gap-0.5 p-1.5 shadow-dropdown',
}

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
      className={cx(BASE, VARIANT_CLASSES[variant])}
      {...rest}
    >
      {children}
    </div>
  )
}
