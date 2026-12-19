import { Outlet } from 'react-router'
import { Sidebar } from '@/components/organisms'
import { AdminLayout } from '@/components/templates'
import { NAV_ITEMS } from '@/config'

export function RootLayout() {
  return (
    <AdminLayout sidebar={<Sidebar links={NAV_ITEMS} />}>
      <Outlet />
    </AdminLayout>
  )
}
