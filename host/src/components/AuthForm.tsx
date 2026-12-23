type AuthFormProps = {
  passwordAutoComplete: 'current-password' | 'new-password'
  submitLabel: string
}

export default function AuthForm({ passwordAutoComplete, submitLabel }: AuthFormProps) {
  return (
    <form className="auth-form" onSubmit={(event) => event.preventDefault()}>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete={passwordAutoComplete} required />
      </label>
      <button type="submit">{submitLabel}</button>
    </form>
  )
}
