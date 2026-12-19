// Tokens only. No hex, no arbitrary values.
import { tw } from '@/utils/ClassNames'
import type { SelectProps } from './Select.Types'

export const styles = tw({
  root: 'rounded-md border border-line-input bg-surface text-sm text-fg',
  size: {
    sm: 'h-control-sm px-1.5',
    md: 'h-control-md pr-2.5 pl-3',
  } satisfies Record<SelectProps['size'], string>,
})
