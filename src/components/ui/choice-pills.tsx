interface ChoicePillsProps<T extends string> {
  options: readonly T[]
  value: T | null
  onChange: (value: T | null) => void
  'aria-label': string
}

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
    <div role="group" aria-label={ariaLabel} className="flex flex-wrap gap-1.5">
      {choices.map((choice) => (
        <button
          key={choice.label}
          type="button"
          aria-pressed={choice.value === value}
          onClick={() => {
            onChange(choice.value)
          }}
          className="h-control-sm rounded-full border border-line-input bg-surface px-3 text-sm font-medium text-fg-secondary not-aria-pressed:hover:border-fg aria-pressed:border-accent-line aria-pressed:bg-accent-subtle aria-pressed:text-accent-fg"
        >
          {choice.label}
        </button>
      ))}
    </div>
  )
}
