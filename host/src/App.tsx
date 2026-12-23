import { RouterProvider } from 'react-router'
import ErrorBoundary from './components/ErrorBoundary'
import { createDataRouter } from './dataRoutes.ts'

const router = createDataRouter()

export default function App() {
  return (
    <ErrorBoundary>
      <RouterProvider router={router} />
    </ErrorBoundary>
  )
}
