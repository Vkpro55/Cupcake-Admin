interface CheckboxGroupProps<T extends string> {
  options: readonly T[]
  value: readonly T[]
  onChange: (value: T[]) => void
}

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
    <div className="grid grid-cols-2 gap-x-3">
      {options.map((option) => (
        <label
          key={option}
          className="flex min-h-control-sm cursor-pointer items-center gap-2 text-sm text-fg"
        >
          <input
            type="checkbox"
            checked={value.includes(option)}
            onChange={(event) => {
              toggle(option, event.target.checked)
            }}
            className="size-4 accent-primary"
          />
          {option}
        </label>
      ))}
    </div>
  )
}
