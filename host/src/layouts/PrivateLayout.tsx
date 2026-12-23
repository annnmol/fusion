import { Suspense } from 'react'
import { Navigate, Outlet } from 'react-router'
import Loader from '../components/Loader'
import Navbar from '../components/Navbar'
// import Sidebar from '../components/Sidebar'
import { selectIsSignedIn, useAuthStore } from '../store/useAuthStore'

export default function PrivateLayout() {
  const isSignedIn = useAuthStore(selectIsSignedIn)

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
