import { cx } from '@/utils/ClassNames'
import { styles } from './Select.Styles'
import type { SelectProps } from './Select.Types'

export function Select({ size, ...rest }: SelectProps) {
  return <select className={cx(styles.root, styles.size[size])} {...rest} />
}
