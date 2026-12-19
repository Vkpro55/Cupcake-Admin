/**
 * Layer: molecules > CheckboxGroup
 * Purpose: checkboxes in two columns, pick many
 * Used by: UserTools
 * TODO: none
 */

import { styles } from './CheckboxGroup.Styles'
import type { CheckboxGroupProps } from './CheckboxGroup.Types'

/**
 * Checkboxes in two columns, pick many. Controlled: stores nothing.
 * @param options - the choices, in display order (row by row); empty renders an empty grid.
 * @param value - the ticked options; values not in options are ignored on screen.
 * @param onChange - called with the new list after each tick / untick.
 * @returns the grid; never null.
 * Gotcha: the new list keeps options order, not click order, so equal picks always compare equal.
 */
export function CheckboxGroup<T extends string>({
  options,
  value,
  onChange,
}: CheckboxGroupProps<T>) {
  function toggle(option: T, isChecked: boolean) {
    onChange(
      isChecked
        ? options.filter((o) => o === option || value.includes(o))
        : value.filter((v) => v !== option),
    )
  }

  return (
    <div className={styles.root}>
      {options.map((option) => (
        <label key={option} className={styles.option}>
          <input
            type="checkbox"
            checked={value.includes(option)}
            onChange={(event) => {
              toggle(option, event.target.checked)
            }}
            className={styles.checkbox}
          />
          {option}
        </label>
      ))}
    </div>
  )
}
