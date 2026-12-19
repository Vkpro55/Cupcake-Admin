import type { City, Gender, Plan } from '@/utils/UserFilters'
import type { UserStatus } from '@/utils/UserStatus'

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
  // ponytail: trusted, not checked. An invalid date makes user-row's dateFormat.format throw and
  // crash the table. The API's zod schema must check it (a strict YYYY-MM-DD date) when it lands.
  /** Calendar date as YYYY-MM-DD, no time or zone. */
  joinedOn: string
}
