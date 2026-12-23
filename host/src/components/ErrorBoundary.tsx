import { Component, type ReactNode } from 'react'

export function ErrorFallback() {
  return (
    <main className="error-fallback">
      <h1>Something went wrong</h1>
      <button type="button" onClick={() => window.location.reload()}>
        Reload page
      </button>
    </main>
  )
}

export default class ErrorBoundary extends Component<{ children: ReactNode }> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    return this.state.hasError ? <ErrorFallback /> : this.props.children
  }
}
