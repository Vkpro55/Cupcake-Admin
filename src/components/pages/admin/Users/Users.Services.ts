/**
 * Layer: pages > admin/Users
 * Purpose: the data door for the users list: the users to page through
 * Used by: Users.Layout
 * TODO: fetch one page plus the total from the users API once it exists (mocks until then)
 */

import { FAKE_USERS } from '@/mocks'
import type { User } from '@/types'

/**
 * The users the list pages through.
 * @returns every fake user, in list order; never throws.
 * Gotcha: ignores filters and status tabs until the users API exists.
 */
export function loadUsers(): User[] {
  return FAKE_USERS
}
