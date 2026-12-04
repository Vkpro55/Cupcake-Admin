import { Search, Users } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface NavItemConfig {
  to: string
  label: string
  icon: LucideIcon
}

export const NAV_ITEMS: readonly NavItemConfig[] = [
  { to: '/search', label: 'Search', icon: Search },
  { to: '/users', label: 'Users', icon: Users },
]
