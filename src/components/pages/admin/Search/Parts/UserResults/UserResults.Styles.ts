import { tw } from '@/utils/ClassNames'

export const styles = tw({
  // tabular: our utility (globals.css): every digit the same width, so the count doesn't jiggle as it changes.
  count: 'tabular text-sm text-fg-secondary',
  countTotal: 'font-semibold text-fg',
})
