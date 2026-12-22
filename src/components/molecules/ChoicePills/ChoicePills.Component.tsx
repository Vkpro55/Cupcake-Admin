import { styles } from './ChoicePills.Styles'
import type { ChoicePillsProps } from './ChoicePills.Types'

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
