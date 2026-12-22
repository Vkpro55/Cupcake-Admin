import { styles } from './AdminLayout.Styles'
import type { AdminLayoutProps } from './AdminLayout.Types'

export function AdminLayout({ sidebar, children }: AdminLayoutProps) {
  return (
    <div className={styles.root}>
      {sidebar}
      <main className={styles.main}>{children}</main>
    </div>
  )
}
