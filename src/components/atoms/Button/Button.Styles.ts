// Tokens only. No hex, no arbitrary values.
import { tw } from '@/utils/ClassNames'
import type { ButtonSize, ButtonVariant } from './Button.Types'

export const styles = tw({
  root: 'rounded-sm text-sm whitespace-nowrap disabled:cursor-default disabled:opacity-50',
  // min-w equal to the height, so an icon button with no padding comes out square.
  size: {
    sm: 'h-control-sm min-w-control-sm',
    md: 'h-control-md min-w-control-md',
  } satisfies Record<ButtonSize, string>,
  variant: {
    primary: 'bg-primary px-3.5 font-semibold text-primary-fg hover:bg-primary-hover',
    secondary: 'border border-line-input bg-surface px-3.5 font-medium text-fg hover:border-fg',
    ghost: 'px-2 font-medium text-fg-muted hover:bg-surface-hover',
    icon: 'inline-flex items-center justify-center border border-transparent text-fg-muted hover:border-fg',
  } satisfies Record<ButtonVariant, string>,
})
