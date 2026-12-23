import { Link, NavLink, useNavigate } from 'react-router'
import { useAuthStore } from '../store/useAuthStore'

export default function Navbar() {
  const navigate = useNavigate()
  const user = useAuthStore((state) => state.user)
  const clearSession = useAuthStore((state) => state.clearSession)
  const displayName = user?.name || user?.email || 'Guest'

  function handleLogout() {
    clearSession()
    return navigate('/login', { replace: true })
  }

  return (
    <header className="navbar">
      <Link className="wordmark" to="/">
        Host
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
        <button className="logout-button" type="button" onClick={handleLogout}>
          Log out
        </button>
      </div>
    </header>
  )
}
