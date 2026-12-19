/**
 * Layer: organisms > Sidebar
 * Purpose: brand and the section links of the admin shell
 * Used by: RootLayout
 * TODO: take the items as a prop (code.followups.md)
 */

import logoUrl from '@/assets/logo.svg'
import { NAV_ITEMS } from '@/config'
import { NavItem } from '@/components/molecules'
import { styles } from './Sidebar.Styles'

export function Sidebar() {
  return (
    <aside className={styles.root}>
      <div className={styles.brand}>
        <img src={logoUrl} alt="Cupcake Logo" className={styles.logo} />
        <h1 className={styles.title}>Cupcake Admin</h1>
      </div>

      <nav>
        <ul>
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <NavItem {...item} />
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}
