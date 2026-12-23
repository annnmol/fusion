import { Suspense } from 'react'
import { Navigate, Outlet, useNavigate } from 'react-router'
import { useEventListener } from '../hooks/useEventListener'
import Loader from './loader'
import Navbar from './navbar'
// import Sidebar from '../components/Sidebar'
import { selectIsSignedIn, useAuthStore } from '../store/useAuthStore'

export default function PrivateLayout() {
  const isSignedIn = useAuthStore(selectIsSignedIn)
  const navigate = useNavigate()

  useEventListener('fusion:view-user', () => void navigate('/users'), isSignedIn)

  if (!isSignedIn) return <Navigate to="/login" replace />

  return (
    <div className="app-shell">
      <Navbar />
      <div className="app-body">
        {/* <Sidebar /> */}
        <main className="page-content">
          <Suspense fallback={<Loader />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  )
}
