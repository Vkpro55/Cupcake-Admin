import { tw } from '@/utils/ClassNames'

export const styles = tw({
  root: 'grid grid-cols-2 gap-x-3',
  option: 'flex min-h-control-sm cursor-pointer items-center gap-2 text-sm text-fg',
  // accent-primary: colours the browser's own checkbox when ticked.
  checkbox: 'size-4 accent-primary',
})
