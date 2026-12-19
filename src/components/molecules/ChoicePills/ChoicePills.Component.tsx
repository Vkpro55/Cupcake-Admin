/**
 * Layer: molecules > ChoicePills
 * Purpose: row of round pills, pick one or Any
 * Used by: UserTools
 * TODO: none
 */

import { styles } from './ChoicePills.Styles'
import type { ChoicePillsProps } from './ChoicePills.Types'

/**
 * Row of round pills, pick one. "Any" comes first and means null. Controlled: stores nothing.
 * @param options - the choices after "Any"; empty shows only "Any".
 * @param value - the picked option, or null for "Any".
 * @param onChange - called with the clicked option (null for "Any"), even if it is already picked.
 * @param aria-label - names the group for screen readers.
 * @returns the pill group; never null.
 * Gotcha: pills are toggle buttons (aria-pressed), one Tab stop each, not radios with arrow keys.
 */
export function ChoicePills<T extends string>({
  options,
  value,
  onChange,
  'aria-label': ariaLabel,
}: ChoicePillsProps<T>) {
  const choices = [
    { label: 'Any', value: null },
    ...options.map((option) => ({ label: option, value: option })),
  ]

  return (
    <div role="group" aria-label={ariaLabel} className={styles.root}>
      {choices.map((choice) => (
        <button
          key={choice.label}
          type="button"
          aria-pressed={choice.value === value}
          onClick={() => {
            onChange(choice.value)
          }}
          className={styles.pill}
        >
          {choice.label}
        </button>
      ))}
    </div>
  )
}
