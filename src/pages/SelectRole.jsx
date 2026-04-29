import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function SelectRole() {
  const navigate = useNavigate()
  const [role, setRole] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async () => {
    if (!role) {
      setError('Please select a role to continue.')
      return
    }
    setLoading(true)
    setError('')

    const googleToken = localStorage.getItem('google_token')
    if (!googleToken) {
      setError('Session expired. Please try Google login again.')
      navigate('/login')
      return
    }

    try {
      const res = await fetch('/accounts/google-login/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token: googleToken,
          role: role,
        }),
      })
      const data = await res.json()

      if (!res.ok) {
        setError(data.message || 'Something went wrong.')
        return
      }

      // Save tokens
      localStorage.setItem('access_token', data.access)
      localStorage.setItem('refresh_token', data.refresh)
      localStorage.setItem('role', data.role)
      localStorage.setItem('email', data.email)
      localStorage.removeItem('google_token')

      // Redirect based on role
      if (data.role === 'company') {
        navigate('/dashboard/company')
      } else {
        navigate('/dashboard/student')
      }

    } catch {
      setError('Network error. Please check if the server is running.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-lg border border-blue-100 p-8">

          {/* Logo */}
          <div className="text-center mb-8">
            <Link to="/" className="font-sora font-extrabold text-2xl tracking-tight text-gray-900">
              No<span className="text-blue-600">Apply</span>
            </Link>
            <div className="w-16 h-16 rounded-2xl bg-blue-50 border-2 border-blue-200 flex items-center justify-center mx-auto mt-6 mb-4 text-2xl">
              👋
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">One last step!</h1>
            <p className="text-base text-gray-500">
              Tell us who you are so we can set up your account correctly.
            </p>
          </div>

          {error && (
            <div className="mb-5 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
              {error}
            </div>
          )}

          {/* Role Selection */}
          <div className="space-y-4 mb-8">
            {/* Student Card */}
            <button
              onClick={() => setRole('student')}
              className={`w-full flex items-start gap-4 p-5 rounded-2xl border-2 transition-all text-left ${
                role === 'student'
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-200 bg-white hover:border-blue-300'
              }`}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0 ${
                role === 'student' ? 'bg-blue-600' : 'bg-blue-50'
              }`}>
                🎓
              </div>
              <div>
                <div className={`font-bold text-base mb-1 ${
                  role === 'student' ? 'text-blue-600' : 'text-gray-900'
                }`}>
                  Student / Talent
                </div>
                <div className="text-sm text-gray-500">
                  I want to showcase my skills and get discovered by companies.
                </div>
              </div>
              {/* Radio indicator */}
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 ml-auto ${
                role === 'student'
                  ? 'border-blue-600 bg-blue-600'
                  : 'border-gray-300'
              }`}>
                {role === 'student' && (
                  <div className="w-2 h-2 rounded-full bg-white" />
                )}
              </div>
            </button>

            {/* Company Card */}
            <button
              onClick={() => setRole('company')}
              className={`w-full flex items-start gap-4 p-5 rounded-2xl border-2 transition-all text-left ${
                role === 'company'
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-200 bg-white hover:border-blue-300'
              }`}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0 ${
                role === 'company' ? 'bg-blue-600' : 'bg-blue-50'
              }`}>
                🏢
              </div>
              <div>
                <div className={`font-bold text-base mb-1 ${
                  role === 'company' ? 'text-blue-600' : 'text-gray-900'
                }`}>
                  Company / Recruiter
                </div>
                <div className="text-sm text-gray-500">
                  I want to browse talent and reach out to candidates directly.
                </div>
              </div>
              {/* Radio indicator */}
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 ml-auto ${
                role === 'company'
                  ? 'border-blue-600 bg-blue-600'
                  : 'border-gray-300'
              }`}>
                {role === 'company' && (
                  <div className="w-2 h-2 rounded-full bg-white" />
                )}
              </div>
            </button>
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading || !role}
            className="w-full py-3 rounded-xl text-base font-bold bg-blue-600 text-white hover:bg-blue-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? 'Setting up your account...' : 'Continue →'}
          </button>

          <p className="text-center text-sm text-gray-400 mt-5">
            <Link to="/login" className="hover:text-blue-600 transition-colors">
              ← Back to login
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}