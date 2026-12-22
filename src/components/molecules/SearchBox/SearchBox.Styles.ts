import { tw } from '@/utils/ClassNames'

export const styles = tw({
  // focus-within:shadow-focus: the focus ring goes on the whole box while the input inside has focus.
  root: 'flex h-control-md w-70 items-center gap-2 rounded-md border border-line-input bg-surface px-2.5 text-fg-muted focus-within:shadow-focus',
  // min-w-0: lets the input shrink in the row; an input has a built-in minimum width.
  // focus-visible:shadow-none: no second ring on the input itself; the box shows it.
  input:
    'min-w-0 flex-1 bg-transparent text-sm text-fg outline-none placeholder:text-fg-placeholder focus-visible:shadow-none',
})
