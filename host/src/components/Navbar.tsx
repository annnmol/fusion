import { Link, NavLink } from 'react-router'

export default function Navbar() {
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
    </header>
  )
}
