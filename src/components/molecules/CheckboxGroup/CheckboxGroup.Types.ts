export interface CheckboxGroupProps<T extends string> {
  options: readonly T[]
  value: readonly T[]
  onChange: (value: T[]) => void
}
