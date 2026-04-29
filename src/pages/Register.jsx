import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { GoogleLogin } from '@react-oauth/google'

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '', confirm_password: '', role: 'student' })
  const [loading, setLoading] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  // ── Save tokens and redirect ──
  const handleAuthSuccess = (data) => {
    localStorage.setItem('access_token', data.access)
    localStorage.setItem('refresh_token', data.refresh)
    localStorage.setItem('role', data.role)
    localStorage.setItem('email', data.email)
    if (data.role === 'company') {
      navigate('/dashboard/company')
    } else {
      navigate('/dashboard/student')
    }
  }

  // ── Normal Register ──
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (form.password !== form.confirm_password) {
      setError('Passwords do not match.')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/accounts/register/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: form.email,
          password: form.password,
          confirm_password: form.confirm_password,
          role: form.role,
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.message || data.email?.[0] || 'Registration failed. Please try again.')
        return
      }
      localStorage.setItem('pending_email', form.email)
      navigate('/verify-otp')
    } catch {
      setError('Network error. Please check if the server is running.')
    } finally {
      setLoading(false)
    }
  }

  // ── Google Register ──
  const handleGoogleSuccess = async (credentialResponse) => {
    setGoogleLoading(true)
    setError('')
    try {
      const res = await fetch('/accounts/google-login/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: credentialResponse.credential }),
      })
      const data = await res.json()

      if (!res.ok) {
        setError(data.message || 'Google sign up failed.')
        return
      }

      // New user → ask for role
      if (data.message === 'role_required') {
        localStorage.setItem('google_token', credentialResponse.credential)
        navigate('/select-role')
        return
      }

      // Existing user → just login
      handleAuthSuccess(data)
    } catch {
      setError('Network error. Please check if the server is running.')
    } finally {
      setGoogleLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-lg border border-blue-100 p-8">
          <div className="text-center mb-8">
            <Link to="/" className="font-sora font-extrabold text-2xl tracking-tight text-gray-900">
              No<span className="text-blue-600">Apply</span>
            </Link>
            <h1 className="text-2xl font-bold text-gray-900 mt-4 mb-1">Create your account</h1>
            <p className="text-base text-gray-500">Start getting hired — not applying.</p>
          </div>

          {error && (
            <div className="mb-5 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
              {error}
            </div>
          )}

          {/* Google Button */}
          <div className="mb-5">
            {googleLoading ? (
              <div className="w-full flex items-center justify-center gap-3 py-2.5 rounded-xl border-2 border-gray-200 bg-white text-gray-500 text-sm font-semibold">
                Connecting to Google...
              </div>
            ) : (
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => setError('Google sign up failed. Please try again.')}
                width="400"
                text="signup_with"
                shape="rectangular"
                theme="outline"
                size="large"
              />
            )}
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-5">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-xs text-gray-400 font-medium">or register with email</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">I am a...</label>
              <div className="grid grid-cols-2 gap-3">
                {['student', 'company'].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setForm({ ...form, role: r })}
                    className={`py-2.5 rounded-xl text-sm font-semibold border-2 transition-all capitalize ${
                      form.role === r
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    {r === 'student' ? '🎓 Student / Talent' : '🏢 Company'}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email address</label>
              <input
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full px-4 py-2.5 text-sm border-2 border-gray-200 rounded-xl bg-white text-gray-900 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-100 placeholder:text-gray-400"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Password</label>
              <input
                name="password"
                type="password"
                required
                value={form.password}
                onChange={handleChange}
                placeholder="Min. 8 characters"
                className="w-full px-4 py-2.5 text-sm border-2 border-gray-200 rounded-xl bg-white text-gray-900 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-100 placeholder:text-gray-400"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Confirm password</label>
              <input
                name="confirm_password"
                type="password"
                required
                value={form.confirm_password}
                onChange={handleChange}
                placeholder="Repeat your password"
                className="w-full px-4 py-2.5 text-sm border-2 border-gray-200 rounded-xl bg-white text-gray-900 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-100 placeholder:text-gray-400"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl text-base font-bold bg-blue-600 text-white hover:bg-blue-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed mt-2"
            >
              {loading ? 'Creating account...' : 'Create Account →'}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-600 font-semibold hover:underline">
              Sign in
            </Link>
          </p>
        </div>

        <p className="text-center text-xs text-gray-400 mt-6">
          By registering you agree to our{' '}
          <Link to="/terms" className="underline hover:text-blue-600">Terms</Link> &{' '}
          <Link to="/privacy" className="underline hover:text-blue-600">Privacy Policy</Link>.
        </p>
      </div>
    </div>
  )
}