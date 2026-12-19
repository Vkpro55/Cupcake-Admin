import type { useUserFilters } from '@/hooks'

export type FilterGroupProps = Pick<
  ReturnType<typeof useUserFilters>,
  'draft' | 'applied' | 'setDraft' | 'clear'
>
