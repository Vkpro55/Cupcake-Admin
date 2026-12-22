export interface CheckboxGroupProps<T extends string> {
  /** The choices, shown row by row. */
  options: readonly T[]
  /** The ticked options; values not in options are ignored. */
  value: readonly T[]
  /** Gets the new list after each tick or untick, in options order (not click order). */
  onChange: (value: T[]) => void
}
