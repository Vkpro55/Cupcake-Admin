// Tokens only. No hex, no arbitrary values.
import { tw } from '@/utils/ClassNames'

export const styles = tw({
  // shrink-0: keeps sidebar width when space is tight
  root: 'flex w-sidebar shrink-0 flex-col gap-6 border-r border-line bg-surface px-3 py-4.5',
  brand: 'flex items-center gap-2.5',
  logo: 'size-7',
  title: 'text-lg leading-tight font-bold tracking-tight text-fg',
})
