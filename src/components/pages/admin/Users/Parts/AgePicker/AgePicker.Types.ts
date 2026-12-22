import type { AgeFilter } from '@/types'

export interface AgePickerProps {
  /** mode decides which dropdowns show; a null min or max means "Any". */
  value: AgeFilter
  /** Exact sends { min: v, max: v }; Range sends one end at a time. */
  onChange: (value: AgeFilter) => void
}

export interface AgeSelectProps {
  label: string
  ages: number[]
  value: number | null
  onChange: (age: number | null) => void
}
