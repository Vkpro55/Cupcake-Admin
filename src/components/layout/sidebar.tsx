import logoUrl from '@/assets/logo.svg'
import { NAV_ITEMS } from '@/config/nav'
import { NavItem } from './nav-item'

export default function sidebar() {
  return (
    // shrink-0: keeps sidebar width when space is tight
    <aside className="flex w-sidebar shrink-0 flex-col gap-6 border-r border-line bg-surface px-3 py-4.5">
      <div className="flex items-center gap-2.5">
        <img src={logoUrl} alt="Cupcake Logo" className="size-7" />
        <h1 className="text-lg leading-tight font-bold tracking-tight text-fg">
          Cupcake Dashboard
        </h1>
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
