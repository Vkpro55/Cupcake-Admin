import { cx } from '@/utils/class-names'
import type { SelectProps } from './select.types'

const SIZE_CLASSES: Record<SelectProps['size'], string> = {
  sm: 'h-control-sm px-1.5',
  md: 'h-control-md pr-2.5 pl-3',
}

/**
 * The browser's own dropdown, styled. Pass <option>s as children; every other prop goes to the
 * <select>.
 * @param size - sm | md; sets height and padding.
 * @returns the <select>; never null.
 * Gotcha: has no label of its own. Give it an id plus a <label htmlFor>, or an aria-label.
 */
export function Select({ size, ...rest }: SelectProps) {
  return (
    <select
      className={cx(
        'rounded-md border border-line-input bg-surface text-sm text-fg',
        SIZE_CLASSES[size],
      )}
      {...rest}
    />
  )
}
