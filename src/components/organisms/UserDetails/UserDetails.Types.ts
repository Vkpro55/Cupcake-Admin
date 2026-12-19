import type { ReactNode } from 'react'
import type { User } from '@/types'

export interface UserDetailsProps {
  user: User
}

export interface FieldProps {
  label: string
  children: ReactNode
}

export interface TileProps {
  label: string
  value: string
  note: string
  isWarning: boolean
}
