/**
 * Layer: pages > admin/Search
 * Purpose: the data door for master search: the users to show
 * Used by: Search.Layout
 * TODO: call the users search API once it exists (mocks until then)
 */

import { FAKE_USERS } from '@/mocks'
import type { User } from '@/types'

/**
 * The users master search shows.
 * @returns every fake user, in list order; never throws.
 * Gotcha: ignores the query and the filters until the search API exists.
 */
export function loadUsers(): User[] {
  return FAKE_USERS
}
