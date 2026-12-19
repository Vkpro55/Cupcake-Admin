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
