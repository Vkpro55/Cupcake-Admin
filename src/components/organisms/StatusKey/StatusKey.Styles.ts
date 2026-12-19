// Tokens only. No hex, no arbitrary values.
import { tw } from '@/utils/ClassNames'

export const styles = tw({
  root: 'flex flex-wrap items-center gap-x-4.5 gap-y-2 border-b border-line-subtle px-4.5 py-2.5 text-xs text-fg-secondary',
  title: 'text-fg-muted',
  item: 'inline-flex items-center gap-1.5',
})
