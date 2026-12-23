import { Link } from 'react-router'
import AuthForm from '../components/AuthForm'

export default function Login() {
  return (
    <>
      <h1>Log in</h1>
      <AuthForm passwordAutoComplete="current-password" submitLabel="Log in" />
      <p>Need an account? <Link to="/signup">Sign up</Link></p>
    </>
  )
}
