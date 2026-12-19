import type { City, FilterKey, Gender, Plan, UserFilters } from '../../types/user.types.ts'

export const PLANS = ['Free', 'Plus', 'Gold'] as const satisfies readonly Plan[]
export const GENDERS = ['Female', 'Male', 'Non-binary'] as const satisfies readonly Gender[]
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
] as const satisfies readonly City[]

// Spec: Exact offers 19–99; Range starts at 18, the lowest age a user can have.
export const EXACT_FROM = 19
export const RANGE_FROM = 18
export const AGE_TO = 99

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
