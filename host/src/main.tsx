import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import { BrowserRouter } from 'react-router'
import './index.css'
import { createDataRouter } from './dataRoutes.tsx'
import { RouterProvider } from 'react-router'
// import App from './App.tsx'
// import AppRoutes from './routes'

// createRoot(document.getElementById('root')!).render(
//   <StrictMode>
//     <BrowserRouter>
//       <App>
//         <AppRoutes />
//       </App>
//     </BrowserRouter>
//   </StrictMode>,
// )

const router = createDataRouter()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
