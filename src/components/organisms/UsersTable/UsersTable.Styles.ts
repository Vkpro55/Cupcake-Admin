// Tokens only. No hex, no arbitrary values.
import { tw } from '@/utils/ClassNames'

export const styles = tw({
  root: 'overflow-x-auto',
  table: 'w-full min-w-205 border-collapse text-sm',
  headRow: 'text-left text-2xs tracking-wider text-fg-muted uppercase',
  head: 'border-b border-line-subtle px-3 py-2.5 font-medium',
  headFirst: 'pl-4.5',
  headNumber: 'text-right',
  headLast: 'pr-4.5',
  srOnly: 'sr-only',
})
