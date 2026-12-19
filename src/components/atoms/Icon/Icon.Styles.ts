// Tokens only. No hex, no arbitrary values.
import { tw } from '@/utils/ClassNames'
import type { IconSize } from './Icon.Types'

export const styles = tw({
  root: 'shrink-0',
  size: {
    sm: 'size-3',
    md: 'size-3.5',
    lg: 'size-4',
  } satisfies Record<IconSize, string>,
  verifiedTick: 'stroke-primary-fg',
})
