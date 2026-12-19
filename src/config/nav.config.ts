import { Search, Users } from 'lucide-react'
import type { NavItemProps } from '@/components/molecules'
import { paths } from '@/routes/routes.config'

export const NAV_ITEMS: readonly NavItemProps[] = [
  { to: paths.search, label: 'Search', icon: Search },
  { to: paths.users, label: 'Users', icon: Users },
]
