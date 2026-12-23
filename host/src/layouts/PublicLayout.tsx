import { Outlet } from 'react-router'

export default function PublicLayout() {
  return (
    <main className="public-layout">
      <div className="auth-panel">
        <Outlet />
      </div>
    </main>
  )
}
