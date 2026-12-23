import { lazy } from 'react'
import { createBrowserRouter, type RouteObject } from 'react-router'
import { ErrorFallback } from './components/error-boundary'
import PrivateLayout from './components/private-layout'
import PublicLayout from './components/public-layout'

const Feed = lazy(() => import('feed/feed'))
// const Feed = lazy(() => import('./pages/feed'))
const Home = lazy(() => import('./pages/home'))
const Login = lazy(() => import('./pages/login'))
const Users = lazy(() => import('./pages/users'))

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
