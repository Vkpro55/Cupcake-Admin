import logoUrl from '@/assets/logo.svg'
import { NAV_ITEMS } from '@/config/nav'
import { NavItem } from '../../molecules/nav-item'
import { styles } from './sidebar.styles'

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
