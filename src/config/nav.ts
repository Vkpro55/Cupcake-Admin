import { Search, Users } from 'lucide-react'
import type { NavItemProps } from '@/components/molecules'

export const NAV_ITEMS: readonly NavItemProps[] = [
  { to: '/search', label: 'Search', icon: Search },
  { to: '/users', label: 'Users', icon: Users },
]
