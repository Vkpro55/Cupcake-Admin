import { tw } from '@/utils/class-names'

export const styles = tw({
  root: 'flex h-control-md items-center gap-2.5 rounded-sm px-2.5 text-sm text-fg-secondary not-aria-[current=page]:hover:bg-surface-hover aria-[current=page]:bg-accent-subtle aria-[current=page]:font-semibold aria-[current=page]:text-accent-fg',
  icon: 'size-4 shrink-0',
  label: 'text-sm font-semibold',
})
