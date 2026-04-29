import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Browse from './pages/Browse'
import Profile from './pages/Profile'
import CreateProfile from './pages/CreateProfile'
import Messages from './pages/Messages'
import Register from './pages/Register'
import VerifyOTP from './pages/VerifyOTP'
import Login from './pages/Login'
import StudentDashboard from './pages/StudentDashboard'
import CompanyDashboard from './pages/CompanyDashboard'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import About   from './pages/About'
import Contact from './pages/Contact'
import SelectRole from './pages/SelectRole'

const AUTH_ROUTES = ['/login', '/register', '/verify-otp','/forgot-password', '/reset-password', '/select-role']

function Layout() {
  const { pathname } = useLocation()
  const isAuthPage = AUTH_ROUTES.some((r) => pathname.startsWith(r))

  return (
    <div className="min-h-screen bg-gray-50">
      {!isAuthPage && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/browse" element={<Browse />} />
        <Route path="/profile/:id" element={<Profile />} />
        <Route path="/create" element={<CreateProfile />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-otp" element={<VerifyOTP />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard/student" element={<StudentDashboard />} />
        <Route path="/dashboard/company" element={<CompanyDashboard />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password"  element={<ResetPassword />} />
        <Route path="/about"   element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/select-role" element={<SelectRole />} />
      </Routes>
    </div>
  )
}

export default function App() {
  return <Layout />
}
