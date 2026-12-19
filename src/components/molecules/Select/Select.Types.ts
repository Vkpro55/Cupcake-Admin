import type { SelectHTMLAttributes } from 'react'

// Omits the native `size` (how many rows a list box shows); here size means the control height.
export interface SelectProps extends Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  'className' | 'size'
> {
  /** sm: compact filters inside a panel header. md: form fields and popovers. */
  size: 'sm' | 'md'
}
