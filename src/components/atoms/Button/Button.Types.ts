import type { ButtonHTMLAttributes } from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'icon'
export type ButtonSize = 'sm' | 'md'

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'> {
  /** primary: the one main action. secondary: outlined. ghost: text only. icon: square, holds one icon. */
  variant: ButtonVariant
  /** Height: sm for rows, popovers and menus; md for toolbars. */
  size: ButtonSize
}
