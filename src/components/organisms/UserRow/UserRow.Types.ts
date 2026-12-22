import type { User } from '@/types'

export interface UserRowProps {
  user: User
  /** Shows the details row. The table decides, so only one row is open at a time. */
  isOpen: boolean
  /**
   * Called on a click anywhere on the row, or Enter / Space while the row has focus. Buttons
   * inside the row must stop their clicks (RowActions does).
   */
  onToggle: () => void
}

export interface DataCellsProps {
  user: User
}
