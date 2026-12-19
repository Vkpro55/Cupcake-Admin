import type { ReactNode } from 'react'
import type { FilterButtonState } from '@/utils/UserFilters'

export interface FilterButtonProps {
  label: string
  state: FilterButtonState
  title: string
  onClear: () => void
  children: ReactNode
}

export interface FilterPanelProps {
  id: string
  anchor: string
  title: string
  onClear: () => void
  onOpenChange: (isOpen: boolean) => void
  children: ReactNode
}
