import { Link } from 'react-router'
import CartControls from '../components/cart-controls'

export default function Home() {
  return (
    <div className="home-page">
      <header className="home-hero">
        <div>
          <h1>Fusion workspace</h1>
          <p>
            The Host loads Feed and Users at runtime and manages authentication and shared state.
          </p>
        </div>
        <div className="module-map" aria-label="Host loads the Feed and Users apps at runtime">
          <span className="module-map-host">Host</span>
          <div className="module-map-remotes">
            <Link to="/feed">Feed <span aria-hidden="true">↗</span></Link>
            <Link to="/users">Users <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </header>
      <CartControls />
      <details className="runtime-details" open>
        <summary>Runtime details</summary>
        <dl>
          <dt>Module origin</dt>
          <dd>{new URL(import.meta.url).origin}</dd>
        </dl>
      </details>
    </div>
  )
}
