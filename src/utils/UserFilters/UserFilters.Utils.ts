import type {
  AgeFilter,
  City,
  FilterButtonState,
  FilterKey,
  UserFilters,
} from '../../types/user.types.ts'
import { EMPTY_FILTERS, FILTER_TITLES } from './UserFilters.Config.ts'

function ageText({ min, max }: AgeFilter): string {
  if (min === null) return max === null ? '' : `up to ${String(max)}`
  if (max === null) return `${String(min)}+`
  if (min === max) return String(min)
  return `${String(min)}–${String(max)}`
}

function cityText(cities: readonly City[]): string {
  const [first, ...rest] = cities
  if (first === undefined) return ''
  return rest.length > 0 ? `${first} +${String(rest.length)}` : first
}

function valueText(filters: UserFilters, key: FilterKey): string {
  switch (key) {
    case 'plan':
      return filters.plan ?? ''
    case 'gender':
      return filters.gender ?? ''
    case 'city':
      return cityText(filters.city)
    case 'age':
      return ageText(filters.age)
  }
}

/**
 * Text for a filter button.
 * @param filters - the filters to describe (usually the draft).
 * @param key - which filter.
 * @returns "Plan" when the filter is empty, else "Plan: Gold", "City: Mumbai +2". Age reads
 *   "Age: 25" (min = max), "Age: 25–31", "Age: 25+" (min only), "Age: up to 30" (max only), and
 *   plain "Age" when both are null, in either mode.
 * Gotcha: City shows only the first pick plus a count, so two different city lists can share a label.
 */
export function filterLabel(filters: UserFilters, key: FilterKey): string {
  const text = valueText(filters, key)
  return text === '' ? FILTER_TITLES[key] : `${FILTER_TITLES[key]}: ${text}`
}

/**
 * Whether one filter has the same value in two filter sets.
 * @param a - first filter set.
 * @param b - second filter set.
 * @param key - which filter to compare.
 * @returns true when equal; never throws.
 * Gotcha: age ignores `mode` (switching Exact ↔ Range alone is not a change). City compares in order,
 * which is safe because CheckboxGroup keeps picks in option order.
 */
export function isSameFilter(a: UserFilters, b: UserFilters, key: FilterKey): boolean {
  switch (key) {
    case 'plan':
      return a.plan === b.plan
    case 'gender':
      return a.gender === b.gender
    case 'city':
      return a.city.join() === b.city.join()
    case 'age':
      return a.age.min === b.age.min && a.age.max === b.age.max
  }
}

/**
 * How a filter button should look.
 * @param draft - what is picked in the dropdowns.
 * @param applied - what the table currently shows.
 * @param key - which filter.
 * @returns 'pending' when draft ≠ applied, else 'applied' when it filters something, else 'idle'.
 * Gotcha: pending wins over applied, so an applied filter that was edited again shows as pending.
 */
export function filterButtonState(
  draft: UserFilters,
  applied: UserFilters,
  key: FilterKey,
): FilterButtonState {
  if (!isSameFilter(draft, applied, key)) return 'pending'
  if (!isSameFilter(applied, EMPTY_FILTERS, key)) return 'applied'
  return 'idle'
}
