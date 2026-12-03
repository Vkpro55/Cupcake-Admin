import { Outlet } from 'react-router'

export function RootLayout() {
  return (
    <div className="flex">
      <aside>Sidebar</aside>
      <main>
        <Outlet />
      </main>
    </div>
  )
}
