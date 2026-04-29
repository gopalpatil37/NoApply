import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

export default function Navbar() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('access_token'))
  const [role, setRole] = useState(localStorage.getItem('role'))

  // Update state when localStorage changes
  useEffect(() => {
    const check = () => {
      setIsLoggedIn(!!localStorage.getItem('access_token'))
      setRole(localStorage.getItem('role'))
    }
    window.addEventListener('storage', check)
    check()
    return () => window.removeEventListener('storage', check)
  }, [pathname]) // re-check on every route change

  const guestLinks = [
    { to: '/', label: 'Home' },
    { to: '/browse', label: 'Browse Talent' },
  ]

  const studentLinks = [
    { to: '/', label: 'Home' },
    { to: '/browse', label: 'Browse Talent' },
    { to: '/dashboard/student', label: 'My Dashboard' },
    { to: '/messages', label: 'Messages' },
  ]

  const companyLinks = [
    { to: '/', label: 'Home' },
    { to: '/browse', label: 'Browse Talent' },
    { to: '/dashboard/company', label: 'My Dashboard' },
    { to: '/messages', label: 'Messages' },
  ]

  const links = isLoggedIn
    ? role === 'company' ? companyLinks : studentLinks
    : guestLinks

  const handleLogout = () => {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    localStorage.removeItem('role')
    localStorage.removeItem('email')
    setIsLoggedIn(false)
    setRole(null)
    setMenuOpen(false)
    navigate('/login')
  }

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm border-b-2 border-blue-600">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="font-sora font-extrabold text-2xl tracking-tight text-gray-900">
          No<span className="text-blue-600">Apply</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`px-4 py-2 rounded-lg text-base font-semibold transition-colors ${
                pathname === l.to
                  ? 'text-blue-600 bg-blue-50'
                  : 'text-gray-600 hover:bg-blue-50 hover:text-blue-600'
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Desktop Right */}
        <div className="hidden md:flex items-center gap-3">
          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-xl text-base font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors"
            >
              Logout
            </button>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 rounded-xl text-base font-semibold text-blue-600 border-2 border-blue-600 hover:bg-blue-50 transition-colors"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 rounded-xl text-base font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2 rounded-lg hover:bg-blue-50 transition-colors"
        >
          <span className={`block w-5 h-0.5 bg-gray-700 transition-all duration-200 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-5 h-0.5 bg-gray-700 transition-all duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-0.5 bg-gray-700 transition-all duration-200 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-blue-100 px-4 py-4 space-y-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setMenuOpen(false)}
              className={`block px-4 py-2.5 rounded-xl text-base font-semibold transition-colors ${
                pathname === l.to
                  ? 'text-blue-600 bg-blue-50'
                  : 'text-gray-600 hover:bg-blue-50 hover:text-blue-600'
              }`}
            >
              {l.label}
            </Link>
          ))}

          <div className="pt-3 border-t border-gray-100 space-y-2">
            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className="w-full py-2.5 rounded-xl text-base font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              >
                Logout
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="block text-center py-2.5 rounded-xl text-base font-semibold text-blue-600 border-2 border-blue-600 hover:bg-blue-50 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMenuOpen(false)}
                  className="block text-center py-2.5 rounded-xl text-base font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}