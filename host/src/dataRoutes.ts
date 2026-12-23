import { lazy } from 'react'
import { createBrowserRouter, type RouteObject } from 'react-router'
import { ErrorFallback } from './components/ErrorBoundary'
import PrivateLayout from './layouts/PrivateLayout'
import PublicLayout from './layouts/PublicLayout'

const Feed = lazy(() => import('./pages/Feed'))
const Home = lazy(() => import('./pages/Home'))
const Login = lazy(() => import('./pages/Login'))
const Users = lazy(() => import('./pages/Users'))

export const dataRoutes = [
  {
    path: '/',
    ErrorBoundary: ErrorFallback,
    children: [
      {
        Component: PublicLayout,
        children: [{ path: 'login', Component: Login }],
      },
      {
        Component: PrivateLayout,
        children: [
          { index: true, Component: Home },
          { path: 'feed', Component: Feed },
          { path: 'users', Component: Users },
        ],
      },
    ],
  },
] satisfies RouteObject[]

export function createDataRouter() {
  return createBrowserRouter(dataRoutes)
}
