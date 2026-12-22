import type { NavItemProps } from '@/components/molecules'

export interface SidebarProps {
  /** In order. Each link's `to` is its React key, so two links to the same path clash. */
  links: readonly NavItemProps[]
}
