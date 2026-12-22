export interface ChoicePillsProps<T extends string> {
  /** The choices after "Any". */
  options: readonly T[]
  /** The picked option, or null for "Any". */
  value: T | null
  /** Gets the clicked option (null for "Any"), even if it's already picked. */
  onChange: (value: T | null) => void
  'aria-label': string
}
