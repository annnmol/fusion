import { createElement, lazy } from 'react'
import { createBrowserRouter, type RouteObject } from 'react-router'
import { ErrorFallback } from './components/error-boundary'
import PrivateLayout from './components/private-layout'
import PublicLayout from './components/public-layout'
import { sharedStore } from './store/sharedSlice'
import { useAuthStore } from './store/useAuthStore'


// const Feed = lazy(() => import('./pages/feed'))
const Home = lazy(() => import('./pages/home'))
const Login = lazy(() => import('./pages/login'))
// const Users = lazy(() => import('./pages/users'))

//remote runtime imports
const FeedRemote = lazy(() => import('feed/feed'))
const UsersRemote = lazy(() => import('users/users'))



function Feed() {
  const email = useAuthStore((state) => state.session?.user?.email)

  return createElement(FeedRemote, { user: email ? { email } : null })
}

function Users() {
  return createElement(UsersRemote, { sharedStore })
}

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
