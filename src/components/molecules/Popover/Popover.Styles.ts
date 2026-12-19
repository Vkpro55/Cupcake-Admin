// Tokens only. No hex, no arbitrary values.
import { tw } from '@/utils/ClassNames'
import type { PopoverProps } from './Popover.Types'

export const styles = tw({
  // open:flex, not flex: a plain display class would override the browser's hidden state.
  root: 'popover-below flex-col rounded-md border border-line bg-surface text-left text-fg open:flex focus-visible:shadow-popover',
  variant: {
    panel: 'w-popover gap-3 px-4 py-3.5 shadow-popover',
    menu: 'w-52.5 gap-0.5 p-1.5 shadow-dropdown',
  } satisfies Record<PopoverProps['variant'], string>,
})
