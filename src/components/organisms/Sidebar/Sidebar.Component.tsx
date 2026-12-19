/**
 * Layer: organisms > Sidebar
 * Purpose: brand and the section links of the admin shell
 * Used by: RootLayout
 * TODO: none
 */

import logoUrl from '@/assets/logo.svg'
import { NavItem } from '@/components/molecules'
import { styles } from './Sidebar.Styles'
import type { SidebarProps } from './Sidebar.Types'

/**
 * The admin shell's left column: the brand, then one NavItem per link.
 * @param links - the section links, in order; an empty list renders the brand and an empty nav.
 * @returns the <aside>; never null.
 * Gotcha: each link's `to` is its React key, so two links to the same path clash.
 */
export function Sidebar({ links }: SidebarProps) {
  return (
    <aside className={styles.root}>
      <div className={styles.brand}>
        <img src={logoUrl} alt="Cupcake Logo" className={styles.logo} />
        <h1 className={styles.title}>Cupcake Admin</h1>
      </div>

      <nav>
        <ul>
          {links.map((item) => (
            <li key={item.to}>
              <NavItem {...item} />
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}
