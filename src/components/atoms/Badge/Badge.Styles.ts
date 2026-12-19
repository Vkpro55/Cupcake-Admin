// Tokens only. No hex, no arbitrary values.
import { tw } from '@/utils/ClassNames'
import type { BadgeProps, BadgeTone } from './Badge.Types'

export const styles = tw({
  root: 'inline-block rounded-full border font-medium',
  tone: {
    neutral: 'border-line-input',
    violet: 'border-tag-violet',
    orange: 'border-tag-orange',
  } satisfies Record<BadgeTone, string>,
  size: {
    sm: 'px-1.75 text-2xs',
    md: 'px-2.5 py-px text-xs',
  } satisfies Record<BadgeProps['size'], string>,
})
