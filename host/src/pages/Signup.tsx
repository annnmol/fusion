import { Link } from 'react-router'
import AuthForm from '../components/AuthForm'

export default function Signup() {
  return (
    <>
      <h1>Sign up</h1>
      <AuthForm passwordAutoComplete="new-password" submitLabel="Sign up" />
      <p>Already have an account? <Link to="/login">Log in</Link></p>
    </>
  )
}
