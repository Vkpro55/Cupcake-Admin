/**
 * Layer: molecules > NavItem
 * Purpose: one sidebar link, highlighted while its page is open
 * Used by: Sidebar
 * TODO: none
 */

import { NavLink } from 'react-router'
import { Icon } from '@/components/atoms'
import { styles } from './NavItem.Styles'
import type { NavItemProps } from './NavItem.Types'

/**
 * One sidebar link: icon + label. It highlights itself while its page is open.
 * @param to - the path the link goes to. It also decides when the link counts as active.
 * @param label - the visible text and the link's only accessible name; an empty string leaves
 *   the link with no name for screen readers.
 * @param icon - the icon's name, decorative only (aria-hidden).
 * @returns a NavLink; never null.
 * Gotcha: "active" is a prefix match on the path. `/users` stays highlighted on `/users/42`
 *   but not on `/users-old`, and the query string is ignored.
 */
export function NavItem({ to, label, icon }: NavItemProps) {
  return (
    <NavLink
      to={to}
      // URL  →  React decides the HTML  →  CSS decides the look
      // aria-current="page" is set by React Router when the link is active
      className={styles.root}
    >
      <Icon name={icon} size="lg" />
      <p className={styles.label}>{label}</p>
    </NavLink>
  )
}
