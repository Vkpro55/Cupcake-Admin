import { Outlet } from 'react-router'
import { Sidebar } from '@/components/organisms'
import { AdminLayout } from '@/components/templates'

export function RootLayout() {
  return (
    <AdminLayout sidebar={<Sidebar />}>
      <Outlet />
    </AdminLayout>
  )
}
