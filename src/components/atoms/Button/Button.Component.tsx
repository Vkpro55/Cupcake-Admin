import { cx } from '@/utils/ClassNames'
import { styles } from './Button.Styles'
import type { ButtonProps } from './Button.Types'

export function Button({ variant, size, type = 'button', ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      className={cx(styles.root, styles.size[size], styles.variant[variant])}
      {...rest}
    />
  )
}
