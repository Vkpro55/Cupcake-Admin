import { cx } from '@/utils/class-names'
import type { BadgeProps, BadgeTone } from './badge.types'

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral: 'border-line-input',
  violet: 'border-tag-violet',
  orange: 'border-tag-orange',
}

const SIZE_CLASSES: Record<BadgeProps['size'], string> = {
  sm: 'px-1.75 text-2xs',
  md: 'px-2.5 py-px text-xs',
}

/**
 * A small outlined pill with a short label.
 * @param tone - outline colour: neutral | violet | orange.
 * @param size - sm | md; sets text size and padding.
 * @param children - the label; keep it to a word or two, it never wraps nicely.
 * @returns a <span>; never null.
 * Gotcha: the text colour comes from the parent, so the same badge reads differently in
 * different places. To change it, colour the children.
 */
export function Badge({ tone, size, children }: BadgeProps) {
  return (
    <span
      className={cx(
        'inline-block rounded-full border font-medium',
        TONE_CLASSES[tone],
        SIZE_CLASSES[size],
      )}
    >
      {children}
    </span>
  )
}
