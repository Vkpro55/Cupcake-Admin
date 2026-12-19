import type { AgeFilter } from '@/types'

export interface AgePickerProps {
  value: AgeFilter
  onChange: (value: AgeFilter) => void
}

export interface AgeSelectProps {
  label: string
  ages: number[]
  value: number | null
  onChange: (age: number | null) => void
}
