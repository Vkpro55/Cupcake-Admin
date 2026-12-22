import { FAKE_USERS } from '@/mocks'
import type { User } from '@/types'

export function loadUsers(): User[] {
  return FAKE_USERS
}
