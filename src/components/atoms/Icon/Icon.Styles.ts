import { tw } from '@/utils/ClassNames'
import type { IconSize } from './Icon.Types'

export const styles = tw({
  // shrink-0: the icon keeps its size when a flex row runs out of room.
  root: 'shrink-0',
  size: {
    sm: 'size-3',
    md: 'size-3.5',
    lg: 'size-4',
  } satisfies Record<IconSize, string>,
  // stroke-primary-fg: the tick's line colour; primary-fg is the colour that sits on primary.
  verifiedTick: 'stroke-primary-fg',
})
