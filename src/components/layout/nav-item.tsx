import { NavLink } from 'react-router'
import type { NavItemConfig } from '@/config/nav'

/**
 * One sidebar link: icon + label. It highlights itself while its page is open.
 * @param to - the path the link goes to. It also decides when the link counts as active.
 * @param label - the visible text and the link's only accessible name; an empty string leaves
 *   the link with no name for screen readers.
 * @param icon - a Lucide icon, decorative only (aria-hidden).
 * @returns a NavLink; never null.
 * Gotcha: "active" is a prefix match on the path. `/users` stays highlighted on `/users/42`
 *   but not on `/users-old`, and the query string is ignored.
 */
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
