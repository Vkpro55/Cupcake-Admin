import { Outlet } from 'react-router'
import { Sidebar } from '@/components/organisms'
import { DashboardLayout } from '@/components/templates'

export function RootLayout() {
  return (
    <DashboardLayout sidebar={<Sidebar />}>
      <Outlet />
    </DashboardLayout>
  )
}
