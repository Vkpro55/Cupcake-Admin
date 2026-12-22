import { tw } from '@/utils/ClassNames'

export const styles = tw({
  // aria-[current=page]: NavLink sets aria-current="page" on the active link; these style it.
  // not-aria-[current=page]:hover: the hover look only on the other links.
  root: 'flex h-control-md items-center gap-2.5 rounded-sm px-2.5 text-sm text-fg-secondary not-aria-[current=page]:hover:bg-surface-hover aria-[current=page]:bg-accent-subtle aria-[current=page]:font-semibold aria-[current=page]:text-accent-fg',
  label: 'text-sm font-semibold',
})
