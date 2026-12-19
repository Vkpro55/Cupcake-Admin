// Tokens only. No hex, no arbitrary values.
import { tw } from '@/utils/ClassNames'

export const styles = tw({
  // dvh: avoids content hiding under mobile browser bars
  root: 'flex min-h-dvh',
  // min-w-0: lets main shrink so wide content doesn't overflow the page
  main: 'min-w-0 flex-1 bg-canvas px-9 pt-8 pb-12',
})
