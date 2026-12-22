import type { ReactNode } from 'react'

export type BadgeTone = 'neutral' | 'violet' | 'orange'

export interface BadgeProps {
  /** Outline colour. Tones carry no meaning; the caller maps its own values to one. */
  tone: BadgeTone
  /** sm: a hint inside another control. md: a tag in a table cell. */
  size: 'sm' | 'md'
  /**
   * The label: a word or two; it doesn't wrap nicely. Its text colour comes from the parent,
   * so colour it here.
   */
  children: ReactNode
}
