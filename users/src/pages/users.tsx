import { useState } from 'react'
import CartControls from '../components/cart-controls'
import { useConnectSharedStore } from '../hooks/useConnectSharedStore'
import { useUsersData } from '../hooks/useUsersData'
import { useSharedState, type SharedStore } from '../store/useSharedStore'
import './users.css'

interface UsersProps {
  sharedStore?: SharedStore
}

export default function Users({ sharedStore }: UsersProps) {
  useConnectSharedStore(sharedStore)
  const email = useSharedState((state) => state.user?.email)
  const { users, hasError, isLoading } = useUsersData()
  const [query, setQuery] = useState('')
  const term = query.trim().toLowerCase()
  const matches = users?.filter(({ firstName, lastName, email }) =>
    `${firstName} ${lastName} ${email}`.toLowerCase().includes(term)
  )

  return (
    <section className="fusion-users" aria-labelledby="users-heading">
      <header className="users-header">
        <div>
          <h1 id="users-heading">Users</h1>
          <p>User profiles from DummyJSON.</p>
        </div>
        <CartControls />
      </header>
      {isLoading && <p className="users-status" role="status">Loading users…</p>}
      {hasError && (
        <div className="users-status">
          <p role="alert">Could not load users.</p>
        </div>
      )}
      {users?.length === 0 && <p className="users-status">No users available.</p>}
      {matches && users && users.length > 0 && (
        <>
          <div className="users-filter">
            <label>
              Search users
              <input
                type="search"
                placeholder="Name or email"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </label>
            <p role="status">{matches.length} of {users.length} users</p>
          </div>
          {matches.length === 0 ? <p className="users-status">No users match your search.</p> : (
            <ul className="users-grid">
              {matches.map((user) => (
                <li key={user.id} className="users-card">
                  <span className="users-avatar" aria-hidden="true">{user.firstName[0]}{user.lastName[0]}</span>
                  <div>
                    <h2>{user.firstName} {user.lastName}{user.email === email && <small>You</small>}</h2>
                    <p>{user.company.title}</p>
                    <p className="users-email">{user.email}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
      <details className="users-runtime" open>
        <summary>Runtime details</summary>
        <dl>
          <dt>Module origin</dt>
          <dd>{new URL(import.meta.url).origin}</dd>
          {sharedStore && <><dt>Host origin</dt><dd>{window.location.origin}</dd></>}
          {email && <><dt>Signed in as</dt><dd>{email}</dd></>}
        </dl>
      </details>
    </section>
  )
}
