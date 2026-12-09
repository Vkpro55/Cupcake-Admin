import { useId } from 'react'
import type { AgeFilter } from '../filters'

const MODES = [
  { mode: 'exact', label: 'Exact' },
  { mode: 'range', label: 'Range' },
] as const

// Spec: Exact offers 19–99; Range starts at 18, the lowest age a user can have.
const EXACT_FROM = 19
const RANGE_FROM = 18
const AGE_TO = 99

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
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-xs text-fg-muted">
        {label}
      </label>
      <select
        id={id}
        value={value ?? ''}
        onChange={(event) => {
          onChange(event.target.value === '' ? null : Number(event.target.value))
        }}
        className="h-control-md w-full rounded-md border border-line-input bg-surface pr-2.5 pl-3 text-sm text-fg"
      >
        <option value="">Any</option>
        {ages.map((age) => (
          <option key={age} value={age}>
            {age}
          </option>
        ))}
      </select>
    </div>
  )
}

function AgeRangeSelects({ value, onChange }: AgePickerProps) {
  return (
    <div className="grid grid-cols-2 gap-2">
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
    <div className="flex flex-col gap-3">
      <div
        role="group"
        aria-label="Age filter type"
        className="flex gap-0.5 rounded-md bg-surface-muted p-0.75"
      >
        {MODES.map(({ mode, label }) => (
          <button
            key={mode}
            type="button"
            aria-pressed={value.mode === mode}
            onClick={() => {
              if (mode !== value.mode) onChange({ mode, min: null, max: null })
            }}
            className="flex-1 rounded-sm py-1.5 text-sm font-medium text-fg-secondary not-aria-pressed:hover:text-fg aria-pressed:bg-surface aria-pressed:text-accent-fg aria-pressed:shadow-xs"
          >
            {label}
          </button>
        ))}
      </div>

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
