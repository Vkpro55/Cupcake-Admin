/**
 * Layer: molecules > SegmentedControl
 * Purpose: row of toggle buttons on a track, exactly one pressed
 * Used by: AgePicker, SearchTypeSwitch, StatusTabs
 * TODO: none
 */

import { cx } from '@/utils/ClassNames'
import { styles } from './SegmentedControl.Styles'
import type { SegmentedControlProps } from './SegmentedControl.Types'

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
