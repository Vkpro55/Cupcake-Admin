import { cx } from '@/utils/ClassNames'
import { styles } from './SegmentedControl.Styles'
import type { SegmentedControlProps } from './SegmentedControl.Types'

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  'aria-label': ariaLabel,
  layout = 'fit',
  canWrap = false,
}: SegmentedControlProps<T>) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cx(styles.root, styles.rootLayout[layout], canWrap && styles.rootWrap)}
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => {
            onChange(option.value)
          }}
          className={cx(styles.item, styles.itemLayout[layout])}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
