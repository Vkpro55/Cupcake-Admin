import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { Dashboard, Search, Users } from '@/components/pages/admin'
import { RootLayout } from './RootLayout'
import { paths } from './routes.config'

// Module scope: one router for the app's lifetime. Not exported, so this file exports only a
// component (react-refresh).
const router = createBrowserRouter([
  {
    path: paths.home,
    Component: RootLayout,
    children: [
      { index: true, Component: Dashboard },
      { path: paths.search, Component: Search },
      { path: paths.users, Component: Users },
    ],
  },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}
