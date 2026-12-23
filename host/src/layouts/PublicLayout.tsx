import { Suspense } from 'react'
import { Navigate, Outlet } from 'react-router'
import Loader from '../components/Loader'
import { selectIsSignedIn, useAuthStore } from '../store/useAuthStore'

export default function PublicLayout() {
  const isSignedIn = useAuthStore(selectIsSignedIn)

  if (isSignedIn) return <Navigate to="/" replace />

  return (
    <main className="public-layout">
      <div className="auth-panel">
        <Suspense fallback={<Loader />}>
          <Outlet />
        </Suspense>
      </div>
    </main>
  )
}
