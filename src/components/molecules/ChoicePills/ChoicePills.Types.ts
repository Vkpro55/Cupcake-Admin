export interface ChoicePillsProps<T extends string> {
  options: readonly T[]
  value: T | null
  onChange: (value: T | null) => void
  'aria-label': string
}
