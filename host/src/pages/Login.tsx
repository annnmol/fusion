import { isAxiosError } from 'axios'
import { useState, type FormEvent } from 'react'
import Loader from '../components/loader'
import { dummyService } from '../services/dummyService'
import { useAuthStore } from '../store/useAuthStore'

export default function Login() {
  const setSession = useAuthStore((state) => state.setSession)
  const [pending, setPending] = useState(false)
  const [message, setMessage] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setPending(true)
    setMessage('')

    try {
      const session = await dummyService.login({
        username: String(form.get('username')).trim(),
        password: String(form.get('password')),
      })
      setSession(session)
    } catch (error) {
      const status = isAxiosError(error) ? error.response?.status : undefined
      setMessage(status === 400 || status === 401
        ? 'The username or password is incorrect.'
        : 'Could not log in. Please try again.')
    } finally {
      setPending(false)
    }
  }

  return (
    <>
      <header className="auth-heading">
        <p className="wordmark"><span className="brand-mark" aria-hidden="true">F</span> Fusion</p>
        <h1>Log in to Fusion</h1>
        <p>Use the prefilled demo account to explore the workspace.</p>
      </header>
      <form className="auth-form" onSubmit={handleSubmit}>
        <label>
          Username
          <input
            name="username"
            defaultValue="emilys"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            required
          />
        </label>
        <label>
          Password
          <input
            name="password"
            type="password"
            defaultValue="emilyspass"
            autoComplete="current-password"
            required
          />
        </label>
        {message && <p className="auth-error" role="alert">{message}</p>}
        <button type="submit" disabled={pending} aria-busy={pending}>
          {pending ? <Loader inline label="Logging in…" /> : 'Log in'}
        </button>
      </form>
    </>
  )
}
