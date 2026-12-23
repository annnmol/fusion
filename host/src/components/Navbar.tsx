import { Link, NavLink } from 'react-router'
import { useAuthStore } from '../store/useAuthStore'

export default function Navbar() {
  const user = useAuthStore((state) => state.session?.user)
  const clearSession = useAuthStore((state) => state.clearSession)
  const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(' ')
  const displayName = fullName || user?.name || user?.username || user?.email || 'Guest'

  return (
    <header className="navbar">
      <Link className="wordmark" to="/">
        <span className="brand-mark" aria-hidden="true">F</span>
        Fusion
      </Link>
      <nav className="navbar-links" aria-label="Primary">
        <NavLink className="nav-link" to="/" end>
          Home
        </NavLink>
        <NavLink className="nav-link" to="/feed">
          Feed
        </NavLink>
        <NavLink className="nav-link" to="/users">
          Users
        </NavLink>
      </nav>
      <div className="navbar-account">
        <span className="navbar-user" title={displayName}>{displayName}</span>
        <button className="logout-button" type="button" onClick={clearSession}>
          Log out
        </button>
      </div>
    </header>
  )
}
