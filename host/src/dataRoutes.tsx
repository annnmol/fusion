import { createBrowserRouter, Outlet, type RouteObject } from 'react-router'
import App from './App'
import Feed from './pages/Feed'
import Home from './pages/Home'
import Users from './pages/Users'

export const dataRoutes = [
  {
    element: (
      <App>
        <Outlet />
      </App>
    ),
    children: [
      { index: true, Component: Home },
      { path: 'feed', Component: Feed },
      { path: 'users', Component: Users },
    ],
  },
] satisfies RouteObject[]

export function createDataRouter() {
  return createBrowserRouter(dataRoutes)
}
