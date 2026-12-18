import { tw } from '@/utils/class-names'
import type { SelectProps } from './select.types'

export const styles = tw({
  root: 'rounded-md border border-line-input bg-surface text-sm text-fg',
  size: {
    sm: 'h-control-sm px-1.5',
    md: 'h-control-md pr-2.5 pl-3',
  } satisfies Record<SelectProps['size'], string>,
})
