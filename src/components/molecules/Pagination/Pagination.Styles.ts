import { tw } from '@/utils/ClassNames'

export const styles = tw({
  // tabular: our utility (globals.css): every digit the same width, so the numbers don't shift.
  root: 'tabular flex items-center justify-end gap-1',
  button:
    'inline-flex h-control-md min-w-control-md items-center justify-center rounded-sm border border-line-input bg-surface px-2 text-sm font-medium text-fg enabled:hover:border-fg disabled:opacity-50',
  // aria-[current=page]: the button of the page you're on.
  pageButton:
    'aria-[current=page]:border-accent-line aria-[current=page]:bg-accent-subtle aria-[current=page]:text-accent-fg',
  gap: 'w-control-xs text-center text-fg-muted',
})
