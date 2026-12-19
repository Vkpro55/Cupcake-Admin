// Tokens only. No hex, no arbitrary values.
import { tw } from '@/utils/ClassNames'

export const styles = tw({
  root: 'flex h-control-md w-70 items-center gap-2 rounded-md border border-line-input bg-surface px-2.5 text-fg-muted focus-within:shadow-focus',
  icon: 'size-4 shrink-0',
  input:
    'min-w-0 flex-1 bg-transparent text-sm text-fg outline-none placeholder:text-fg-placeholder focus-visible:shadow-none',
})
