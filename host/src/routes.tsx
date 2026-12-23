import { Route, Routes } from 'react-router'
import Feed from './pages/Feed'
import Home from './pages/Home'
import Users from './pages/Users'

export default function AppRoutes() {
  return (
    <Routes>
      <Route index element={<Home />} />
      <Route path="feed" element={<Feed />} />
      <Route path="users" element={<Users />} />
    </Routes>
  )
}
