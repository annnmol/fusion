import { createBrowserRouter, type RouteObject } from 'react-router'
import PrivateLayout from './layouts/PrivateLayout'
import PublicLayout from './layouts/PublicLayout'
import Feed from './pages/Feed'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Users from './pages/Users'

export const dataRoutes = [
  {
    Component: PublicLayout,
    children: [
      { path: 'login', Component: Login },
      { path: 'signup', Component: Signup },
    ],
  },
  {
    Component: PrivateLayout,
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
