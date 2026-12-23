import type { ReactNode } from 'react'
import Navbar from './components/Navbar'
// import Sidebar from './components/Sidebar'

function App({ children }: { children: ReactNode }) {
  return (
    <div className="app-shell">
      <Navbar />
      <div className="app-body">
        {/* <Sidebar /> */}
        <main className="page-content">
          {children}
        </main>
      </div>
    </div>
  )
}

export default App
