import { RouterProvider } from 'react-router'
import ErrorBoundary from './components/error-boundary.tsx'
import { createDataRouter } from './dataRoutes.ts'

const router = createDataRouter()

export default function App() {
  return (
    <ErrorBoundary>
      <RouterProvider router={router} />
    </ErrorBoundary>
  )
}
