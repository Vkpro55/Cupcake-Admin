import type { User } from '@/types'

export interface UserRowProps {
  user: User
  isOpen: boolean
  onToggle: () => void
}

export interface DataCellsProps {
  user: User
}
