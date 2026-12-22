import logoUrl from '@/assets/logo.svg'
import { NavItem } from '@/components/molecules'
import { styles } from './Sidebar.Styles'
import type { SidebarProps } from './Sidebar.Types'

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
