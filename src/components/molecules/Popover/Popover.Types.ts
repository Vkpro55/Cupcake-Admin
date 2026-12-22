import type { HTMLAttributes, ReactNode } from 'react'

export interface PopoverProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'className' | 'style' | 'popover'
> {
  /** The id the trigger button names in popoverTarget. */
  id: string
  /** The trigger's anchor-name (`--x`); the popover sits under it. Each trigger needs its own. */
  anchor: string
  /** panel: a titled box with controls. menu: a narrow list of actions. */
  variant: 'panel' | 'menu'
  children: ReactNode
}
