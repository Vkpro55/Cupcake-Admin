import { Outlet } from 'react-router'
import Sidebar from '@/components/layout/sidebar'

export function RootLayout() {
  return (
    // dvh: avoids content hiding under mobile browser bars
    <div className="flex min-h-dvh">
      <Sidebar />
      {/* min-w-0: lets main shrink so wide content doesn't overflow the page */}
      <main className="min-w-0 flex-1 bg-canvas px-9 pt-8 pb-12">
        <Outlet />
      </main>
    </div>
  )
}
