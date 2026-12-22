import { tw } from '@/utils/ClassNames'

export const styles = tw({
  // min-h-dvh: at least the full screen height. dvh follows a phone's browser bar as it hides and shows.
  root: 'flex min-h-dvh',
  // min-w-0: lets main shrink below its content's width, so a wide table scrolls inside it
  //   instead of widening the page.
  main: 'min-w-0 flex-1 bg-canvas px-9 pt-8 pb-12',
})
