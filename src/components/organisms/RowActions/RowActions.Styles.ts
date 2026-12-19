// Tokens only. No hex, no arbitrary values.
import { tw } from '@/utils/ClassNames'

export const styles = tw({
  root: 'inline-flex items-center gap-1',
  moreIcon: 'size-4',
  divider: 'mx-0.5 my-1 border-line-subtle',
  item: 'flex h-9.5 items-center gap-2.5 rounded-md px-2.5 text-base font-medium hover:bg-surface-muted focus-visible:bg-surface-muted',
  itemNormal: 'text-fg',
  itemDanger: 'text-danger-fg',
  icon: 'size-4',
  iconNormal: 'text-fg-muted',
  iconDanger: 'text-danger-fg',
  status: 'mt-1 border-t border-line-subtle px-2.5 pt-1.5 pb-0.5 text-2xs text-fg-muted',
})
