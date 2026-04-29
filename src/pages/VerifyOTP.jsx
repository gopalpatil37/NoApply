import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function VerifyOTP() {
  const navigate = useNavigate()
  const email = localStorage.getItem('pending_email') || ''
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [loading, setLoading] = useState(false)
  const [resendLoading, setResendLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [resendTimer, setResendTimer] = useState(60)
  const inputs = useRef([])

  useEffect(() => {
    if (resendTimer <= 0) return
    const t = setTimeout(() => setResendTimer((v) => v - 1), 1000)
    return () => clearTimeout(t)
  }, [resendTimer])

  const handleOtpChange = (i, val) => {
    if (!/^\d?$/.test(val)) return
    const next = [...otp]
    next[i] = val
    setOtp(next)
    if (val && i < 5) inputs.current[i + 1]?.focus()
  }

  const handleKeyDown = (i, e) => {
    if (e.key === 'Backspace' && !otp[i] && i > 0) {
      inputs.current[i - 1]?.focus()
    }
  }

  const handlePaste = (e) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (pasted.length === 6) {
      setOtp(pasted.split(''))
      inputs.current[5]?.focus()
    }
  }

  const handleVerify = async (e) => {
    e.preventDefault()
    const code = otp.join('')
    if (code.length < 6) { setError('Please enter the full 6-digit OTP.'); return }
    setLoading(true)
    setError('')
    setSuccess('')
    try {
      const res = await fetch('/accounts/verify/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp: code }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.message || 'Invalid or expired OTP.')
        return
      }
      setSuccess('Email verified successfully! Redirecting to login...')
      localStorage.removeItem('pending_email')
      setTimeout(() => navigate('/login'), 1500)
    } catch {
      setError('Network error. Please check if the server is running.')
    } finally {
      setLoading(false)
    }
  }

  const handleResend = async () => {
    if (resendTimer > 0) return
    setResendLoading(true)
    setError('')
    setSuccess('')
    try {
      const res = await fetch('/accounts/resend-otp/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.message || 'Failed to resend OTP.')
        return
      }
      setSuccess('New OTP sent to your email!')
      setResendTimer(60)
      setOtp(['', '', '', '', '', ''])
      inputs.current[0]?.focus()
    } catch {
      setError('Network error. Please check if the server is running.')
    } finally {
      setResendLoading(false)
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
            <div className="w-16 h-16 rounded-2xl bg-blue-50 border-2 border-blue-200 flex items-center justify-center mx-auto mt-6 mb-4">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <path d="M4 8l12 8 12-8" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <rect x="2" y="6" width="28" height="20" rx="3" stroke="#2563eb" strokeWidth="2"/>
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Check your email</h1>
            <p className="text-base text-gray-500">
              We sent a 6-digit code to{' '}
              <span className="font-semibold text-gray-700">{email}</span>
            </p>
          </div>

          {error && (
            <div className="mb-5 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
              {error}
            </div>
          )}
          {success && (
            <div className="mb-5 px-4 py-3 rounded-xl bg-green-50 border border-green-200 text-green-700 text-sm font-medium">
              {success}
            </div>
          )}

          <form onSubmit={handleVerify}>
            <div className="flex gap-3 justify-center mb-7" onPaste={handlePaste}>
              {otp.map((digit, i) => (
                <input
                  key={i}
                  ref={(el) => (inputs.current[i] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(i, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(i, e)}
                  className="w-12 h-14 text-center text-xl font-bold border-2 border-gray-200 rounded-xl bg-white text-gray-900 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              ))}
            </div>

            <button
              type="submit"
              disabled={loading || otp.join('').length < 6}
              className="w-full py-3 rounded-xl text-base font-bold bg-blue-600 text-white hover:bg-blue-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? 'Verifying...' : 'Verify Email →'}
            </button>
          </form>

          <div className="text-center mt-6">
            <p className="text-sm text-gray-500">
              Didn't receive the code?{' '}
              <button
                onClick={handleResend}
                disabled={resendTimer > 0 || resendLoading}
                className={`font-semibold transition-colors ${
                  resendTimer > 0 || resendLoading
                    ? 'text-gray-400 cursor-default'
                    : 'text-blue-600 hover:underline'
                }`}
              >
                {resendLoading
                  ? 'Sending...'
                  : resendTimer > 0
                  ? `Resend in ${resendTimer}s`
                  : 'Resend OTP'}
              </button>
            </p>
          </div>

          <p className="text-center text-sm text-gray-400 mt-5">
            <Link to="/register" className="hover:text-blue-600 transition-colors">← Back to register</Link>
          </p>
        </div>
      </div>
    </div>
  )
}