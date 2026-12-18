/** How a filter button looks: untouched, picked but not applied, or applied. */
export type FilterButtonState = 'idle' | 'pending' | 'applied'

export const PLANS = ['Free', 'Plus', 'Gold'] as const
export const GENDERS = ['Female', 'Male', 'Non-binary'] as const
export const CITIES = [
  'Ahmedabad',
  'Bengaluru',
  'Chennai',
  'Delhi',
  'Goa',
  'Hyderabad',
  'Jaipur',
  'Kochi',
  'Kolkata',
  'Lucknow',
  'Mumbai',
  'Pune',
] as const

export type Plan = (typeof PLANS)[number]
export type Gender = (typeof GENDERS)[number]
export type City = (typeof CITIES)[number]

// Spec: Exact offers 19–99; Range starts at 18, the lowest age a user can have.
export const EXACT_FROM = 19
export const RANGE_FROM = 18
export const AGE_TO = 99

export interface AgeFilter {
  // Which picker is shown. Not part of the filter itself: Clear resets it to 'exact'.
  mode: 'exact' | 'range'
  min: number | null
  max: number | null
}

/** null / [] means "Any": no filter on that field. */
export interface UserFilters {
  plan: Plan | null
  gender: Gender | null
  city: City[]
  age: AgeFilter
}

export type FilterKey = keyof UserFilters

export const EMPTY_FILTERS: UserFilters = {
  plan: null,
  gender: null,
  city: [],
  age: { mode: 'exact', min: null, max: null },
}

export const FILTER_KEYS = ['plan', 'city', 'age', 'gender'] as const satisfies readonly FilterKey[]

export const FILTER_TITLES: Record<FilterKey, string> = {
  plan: 'Plan',
  city: 'City',
  age: 'Age',
  gender: 'Gender',
}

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
 * @returns "Plan" when the filter is empty, else "Plan: Gold", "City: Mumbai +2", "Age: 25–31".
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
