import { cx } from '@/utils/ClassNames'
import { styles } from './select.styles'
import type { SelectProps } from './select.types'

/**
 * The browser's own dropdown, styled. Pass <option>s as children; every other prop goes to the
 * <select>.
 * @param size - sm | md; sets height and padding.
 * @returns the <select>; never null.
 * Gotcha: has no label of its own. Give it an id plus a <label htmlFor>, or an aria-label.
 */
export function Select({ size, ...rest }: SelectProps) {
  return <select className={cx(styles.root, styles.size[size])} {...rest} />
}
