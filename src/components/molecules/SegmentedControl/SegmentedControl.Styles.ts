// Tokens only. No hex, no arbitrary values.
import { tw } from '@/utils/ClassNames'
import type { SegmentedLayout } from './SegmentedControl.Types'

export const styles = tw({
  root: 'flex gap-0.5 rounded-md bg-surface-muted p-0.75',
  rootLayout: {
    fit: 'self-start',
    fill: '',
  } satisfies Record<SegmentedLayout, string>,
  rootWrap: 'flex-wrap',
  item: 'inline-flex items-center justify-center gap-1.5 rounded-sm py-1.5 text-sm font-medium text-fg-secondary not-aria-pressed:hover:text-fg aria-pressed:bg-surface aria-pressed:text-accent-fg aria-pressed:shadow-xs',
  itemLayout: {
    fit: 'px-3',
    fill: 'flex-1',
  } satisfies Record<SegmentedLayout, string>,
})
