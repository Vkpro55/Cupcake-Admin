import type { ReactNode } from 'react'
import type { FilterButtonState } from '@/types'

export interface FilterButtonProps {
  /** Button text: "Plan", or "Plan: Gold" once a value is picked. */
  label: string
  /** Only changes the button's look. */
  state: FilterButtonState
  /** Panel heading, also the panel's accessible name. */
  title: string
  /** Resets this filter; the panel stays open. */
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
