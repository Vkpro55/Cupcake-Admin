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
  value: T
  onChange: (value: T) => void
  'aria-label': string
  /** fit (default): as wide as its options. fill: stretches, options share the width equally. */
  layout?: SegmentedLayout
  /** Lets options wrap onto a second line when space runs out. Default false. */
  canWrap?: boolean
}
