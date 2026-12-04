import { NavLink } from 'react-router'
import type { NavItemConfig } from '@/config/nav'

export function NavItem({ to, label, icon: Icon }: NavItemConfig) {
  return (
    <NavLink
      to={to}
      // URL  →  React decides the HTML  →  CSS decides the look
      // aria-current="page" is set by React Router when the link is active
      className="flex h-control-md items-center gap-2.5 rounded-sm px-2.5 text-sm text-fg-secondary not-aria-[current=page]:hover:bg-surface-hover aria-[current=page]:bg-accent-subtle aria-[current=page]:font-semibold aria-[current=page]:text-accent-fg"
    >
      <Icon className="size-4 shrink-0" strokeWidth={1.5} aria-hidden />
      <p className="text-sm font-semibold">{label}</p>
    </NavLink>
  )
}
