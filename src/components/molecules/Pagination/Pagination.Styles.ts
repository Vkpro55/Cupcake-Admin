// Tokens only. No hex, no arbitrary values.
import { tw } from '@/utils/ClassNames'

export const styles = tw({
  root: 'tabular flex items-center justify-end gap-1',
  button:
    'inline-flex h-control-md min-w-control-md items-center justify-center rounded-sm border border-line-input bg-surface px-2 text-sm font-medium text-fg enabled:hover:border-line-strong disabled:opacity-50',
  pageButton:
    'aria-[current=page]:border-accent-line aria-[current=page]:bg-accent-subtle aria-[current=page]:text-accent-fg',
  icon: 'size-4',
  gap: 'w-control-xs text-center text-fg-muted',
})
