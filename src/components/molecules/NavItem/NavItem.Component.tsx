import { NavLink } from 'react-router'
import { Icon } from '@/components/atoms'
import { styles } from './NavItem.Styles'
import type { NavItemProps } from './NavItem.Types'

export function NavItem({ to, label, icon }: NavItemProps) {
  return (
    <NavLink to={to} className={styles.root}>
      <Icon name={icon} size="lg" />
      <p className={styles.label}>{label}</p>
    </NavLink>
  )
}
