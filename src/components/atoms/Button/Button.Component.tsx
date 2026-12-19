/**
 * Layer: atoms > Button
 * Purpose: a button in one of the design system's looks
 * Used by: FilterButton, RowActions, UserTools
 * TODO: disabled primary still darkens on hover (code.followups.md)
 */

import { cx } from '@/utils/ClassNames'
import { styles } from './Button.Styles'
import type { ButtonProps } from './Button.Types'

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
      className={cx(styles.root, styles.size[size], styles.variant[variant])}
      {...rest}
    />
  )
}
