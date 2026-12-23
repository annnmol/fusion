import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createDataRouter } from './dataRoutes.tsx'
import { RouterProvider } from 'react-router'

const router = createDataRouter()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
