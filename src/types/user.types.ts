// The lists the UI shows (PLANS, GENDERS, CITIES, USER_STATUSES) live in utils/UserFilters and
// utils/UserStatus and are checked against these types with `satisfies`.
export type Plan = 'Free' | 'Plus' | 'Gold'
export type Gender = 'Female' | 'Male' | 'Non-binary'
export type City =
  | 'Ahmedabad'
  | 'Bengaluru'
  | 'Chennai'
  | 'Delhi'
  | 'Goa'
  | 'Hyderabad'
  | 'Jaipur'
  | 'Kochi'
  | 'Kolkata'
  | 'Lucknow'
  | 'Mumbai'
  | 'Pune'

export type UserStatus = 'active' | 'pending' | 'flagged' | 'suspended' | 'banned'
export type UserAction = 'clearFlag' | 'unsuspend' | 'unban' | 'suspend' | 'ban' | 'delete'

/** One row of the users list. Will be inferred from the API's zod schema once the API exists. */
export interface User {
  id: string
  name: string
  status: UserStatus
  isVerified: boolean
  age: number
  gender: Gender
  city: City
  plan: Plan
  matches: number
  reports: number
  // ponytail: trusted, not checked. An invalid date makes UserRow's dateFormat.format throw and
  // crash the table. The API's zod schema must check it (a strict YYYY-MM-DD date) when it lands.
  /** Calendar date as YYYY-MM-DD, no time or zone. */
  joinedOn: string
}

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

/** How a filter button looks: untouched, picked but not applied, or applied. */
export type FilterButtonState = 'idle' | 'pending' | 'applied'
