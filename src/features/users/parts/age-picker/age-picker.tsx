import { useId } from 'react'
import { SegmentedControl, Select } from '@/components/molecules'
import { AGE_TO, EXACT_FROM, RANGE_FROM, type AgeFilter } from '@/utils/UserFilters'
import { styles } from './age-picker.styles'

const MODES = [
  { value: 'exact', label: 'Exact' },
  { value: 'range', label: 'Range' },
] as const

function agesBetween(from: number, to: number): number[] {
  return Array.from({ length: to - from + 1 }, (_, i) => from + i)
}

interface AgeSelectProps {
  label: string
  ages: number[]
  value: number | null
  onChange: (age: number | null) => void
}

function AgeSelect({ label, ages, value, onChange }: AgeSelectProps) {
  const id = useId()
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.fieldLabel}>
        {label}
      </label>
      <Select
        id={id}
        size="md"
        value={value ?? ''}
        onChange={(event) => {
          onChange(event.target.value === '' ? null : Number(event.target.value))
        }}
      >
        <option value="">Any</option>
        {ages.map((age) => (
          <option key={age} value={age}>
            {age}
          </option>
        ))}
      </Select>
    </div>
  )
}

function AgeRangeSelects({ value, onChange }: AgePickerProps) {
  return (
    <div className={styles.range}>
      <AgeSelect
        label="Min age"
        ages={agesBetween(RANGE_FROM, value.max ?? AGE_TO)}
        value={value.min}
        onChange={(min) => {
          onChange({ ...value, min })
        }}
      />
      <AgeSelect
        label="Max age"
        ages={agesBetween(value.min ?? RANGE_FROM, AGE_TO)}
        value={value.max}
        onChange={(max) => {
          onChange({ ...value, max })
        }}
      />
    </div>
  )
}

interface AgePickerProps {
  value: AgeFilter
  onChange: (value: AgeFilter) => void
}

/**
 * Exact / Range switch plus native age dropdowns. Controlled: stores nothing.
 * @param value - mode decides which dropdowns show; null min / max means "Any".
 * @param onChange - Exact picks send { min: v, max: v }; Range sends one end at a time.
 * @returns the picker; never null.
 * Gotcha: switching mode sends an empty age (the old pick doesn't carry over). Max's list starts
 * at Min and Min's list ends at Max, so Max can't go below Min.
 */
export function AgePicker({ value, onChange }: AgePickerProps) {
  return (
    <div className={styles.root}>
      <SegmentedControl
        options={MODES}
        value={value.mode}
        onChange={(mode) => {
          if (mode !== value.mode) onChange({ mode, min: null, max: null })
        }}
        aria-label="Age filter type"
        layout="fill"
      />

      {value.mode === 'exact' ? (
        <AgeSelect
          label="Age"
          ages={agesBetween(EXACT_FROM, AGE_TO)}
          value={value.min}
          onChange={(age) => {
            onChange({ mode: 'exact', min: age, max: age })
          }}
        />
      ) : (
        <AgeRangeSelects value={value} onChange={onChange} />
      )}
    </div>
  )
}
