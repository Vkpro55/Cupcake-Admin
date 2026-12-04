import { createBrowserRouter } from 'react-router'
import { paths } from '@/config/paths'
import { RootLayout } from './routes/root-layout'
import { OverviewPage } from '@/features/overview'

export const router = createBrowserRouter([
  {
    path: paths.home,
    Component: RootLayout,
    children: [{ index: true, Component: OverviewPage }],
  },
])
