import { cx } from '@/utils/class-names'
import type { ButtonProps, ButtonSize, ButtonVariant } from './button.types'

const BASE = 'rounded-sm text-sm whitespace-nowrap disabled:cursor-default disabled:opacity-50'

// min-w equal to the height, so an icon button with no padding comes out square.
const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-control-sm min-w-control-sm',
  md: 'h-control-md min-w-control-md',
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-primary px-3.5 font-semibold text-primary-fg hover:bg-primary-hover',
  secondary: 'border border-line-input bg-surface px-3.5 font-medium text-fg hover:border-fg',
  ghost: 'px-2 font-medium text-fg-muted hover:bg-surface-hover',
  icon: 'inline-flex items-center justify-center border border-transparent text-fg-muted hover:border-fg',
}

/**
 * A button in one of the design system's looks. Every other prop goes to the <button>.
 * @param variant - primary | secondary | ghost | icon.
 * @param size - sm | md; sets the height.
 * @param type - defaults to 'button', so a Button inside a form never submits it by accident.
 * @returns the <button>; never null.
 * Gotcha: no className. A look this doesn't cover is a new variant, not a one-off class.
 */
export function Button({ variant, size, type = 'button', ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      className={cx(BASE, SIZE_CLASSES[size], VARIANT_CLASSES[variant])}
      {...rest}
    />
  )
}
