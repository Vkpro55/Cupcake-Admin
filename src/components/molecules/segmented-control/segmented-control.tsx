import { cx } from '@/utils/class-names'
import { styles } from './segmented-control.styles'
import type { SegmentedControlProps } from './segmented-control.types'

/**
 * A row of toggle buttons on a grey track; exactly one is pressed. Controlled: stores nothing.
 * @param options - value + label per button, in order; empty renders an empty track.
 * @param value - the pressed option's value; a value not in options presses nothing.
 * @param onChange - called with the clicked option's value, even when it is already pressed.
 * @param aria-label - names the group for screen readers.
 * @param layout - fit (default) or fill; see SegmentedControlProps.
 * @param canWrap - let options wrap; default false.
 * @returns the group; never null.
 * Gotcha: buttons with aria-pressed, one Tab stop each, not radios with arrow keys.
 */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  'aria-label': ariaLabel,
  layout = 'fit',
  canWrap = false,
}: SegmentedControlProps<T>) {
  const isFill = layout === 'fill'
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cx(styles.root, !isFill && styles.rootFit, canWrap && styles.rootWrap)}
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => {
            onChange(option.value)
          }}
          className={cx(styles.item, isFill ? styles.itemFill : styles.itemFit)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
