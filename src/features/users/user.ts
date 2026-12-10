import type { City, Gender, Plan } from './filters'
import type { UserStatus } from './statuses'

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
  /** Calendar date as YYYY-MM-DD, no time or zone. */
  joinedOn: string
}
