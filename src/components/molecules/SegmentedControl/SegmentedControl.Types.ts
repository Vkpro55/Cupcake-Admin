import type { ReactNode } from 'react'

/** fit: as wide as its options. fill: stretches, options share the width equally. */
export type SegmentedLayout = 'fit' | 'fill'

export interface SegmentedOption<T extends string> {
  value: T
  /** Text, or text plus a small extra such as a Badge. */
  label: ReactNode
}

export interface SegmentedControlProps<T extends string> {
  options: readonly SegmentedOption<T>[]
  /** The pressed option's value; a value not in options presses nothing. */
  value: T
  /** Gets the clicked option's value, even when it's already pressed. */
  onChange: (value: T) => void
  'aria-label': string
  /** fit (default): as wide as its options. fill: stretches, options share the width equally. */
  layout?: SegmentedLayout
  /** Lets options wrap onto a second line when space runs out. Default false. */
  canWrap?: boolean
}
