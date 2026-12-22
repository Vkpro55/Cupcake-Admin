import { tw } from '@/utils/ClassNames'

export const styles = tw({
  // overflow-x-auto: the table scrolls sideways when the page is narrower than it.
  root: 'overflow-x-auto',
  // min-w-205: never narrower than 820px; below that it scrolls instead of squeezing the columns.
  table: 'w-full min-w-205 border-collapse text-sm',
  headRow: 'text-left text-2xs tracking-wider text-fg-muted uppercase',
  head: 'border-b border-line-subtle px-3 py-2.5 font-medium',
  headFirst: 'pl-4.5',
  headNumber: 'text-right',
  headLast: 'pr-4.5',
  // sr-only: hidden on screen, still read by screen readers.
  srOnly: 'sr-only',
})
