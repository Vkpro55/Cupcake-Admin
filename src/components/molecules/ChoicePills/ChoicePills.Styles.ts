// Tokens only. No hex, no arbitrary values.
import { tw } from '@/utils/ClassNames'

export const styles = tw({
  root: 'flex flex-wrap gap-1.5',
  pill: 'h-control-sm rounded-full border border-line-input bg-surface px-3 text-sm font-medium text-fg-secondary not-aria-pressed:hover:border-fg aria-pressed:border-accent-line aria-pressed:bg-accent-subtle aria-pressed:text-accent-fg',
})
