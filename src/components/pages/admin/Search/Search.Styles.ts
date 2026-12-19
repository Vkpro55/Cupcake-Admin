// Tokens only. No hex, no arbitrary values.
import { tw } from '@/utils/ClassNames'

export const styles = tw({
  root: 'flex flex-col gap-3.5',
  search: 'flex flex-col gap-2.5',
  unavailable: 'rounded-md border border-line bg-surface px-4.5 py-8 text-center text-fg-muted',
})
