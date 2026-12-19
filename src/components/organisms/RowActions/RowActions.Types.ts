import type { User } from '@/types'

export interface RowActionsProps {
  user: User
}

export interface ActionsMenuProps {
  id: string
  anchor: string
  user: User
}
