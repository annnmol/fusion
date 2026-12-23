import { Route, Routes } from 'react-router'
import PrivateLayout from './layouts/PrivateLayout'
import PublicLayout from './layouts/PublicLayout'
import Feed from './pages/Feed'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Users from './pages/Users'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<Signup />} />
      </Route>
      <Route element={<PrivateLayout />}>
        <Route index element={<Home />} />
        <Route path="feed" element={<Feed />} />
        <Route path="users" element={<Users />} />
      </Route>
    </Routes>
  )
}
