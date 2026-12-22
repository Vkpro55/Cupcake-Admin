import type { SelectHTMLAttributes } from 'react'

export interface SelectProps extends Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  'className' | 'size'
> {
  /**
   * sm: compact filters inside a panel header. md: form fields and popovers.
   * Replaces the native size (rows in a list box).
   */
  size: 'sm' | 'md'
}
