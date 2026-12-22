import { tw } from '@/utils/ClassNames'
import type { PopoverProps } from './Popover.Types'

export const styles = tw({
  // popover-below: our utility (globals.css): opens 8px under its button, flips above when there's no room.
  // open:flex: a popover is hidden until opened; open: matches only while it's open.
  // focus-visible:shadow-popover: keeps its own shadow instead of the global orange focus ring.
  root: 'popover-below flex-col rounded-md border border-line bg-surface text-left text-fg open:flex focus-visible:shadow-popover',
  variant: {
    panel: 'w-popover gap-3 px-4 py-3.5 shadow-popover',
    menu: 'w-52.5 gap-0.5 p-1.5 shadow-dropdown',
  } satisfies Record<PopoverProps['variant'], string>,
})
