// Tokens only. No hex, no arbitrary values.
import { tw } from '@/utils/ClassNames'

export const styles = tw({
  root: 'flex flex-col gap-3',
  field: 'flex flex-col gap-1',
  fieldLabel: 'text-xs text-fg-muted',
  range: 'grid grid-cols-2 gap-2',
})
