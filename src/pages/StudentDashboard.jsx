import { Link } from 'react-router-dom'
import Footer from '../components/Footer'

const STATS = [
  { label: 'Profile Views', value: '142', icon: '👁️', color: 'bg-blue-50 text-blue-600' },
  { label: 'Companies Interested', value: '8', icon: '🏢', color: 'bg-indigo-50 text-indigo-600' },
  { label: 'Messages Received', value: '5', icon: '✉️', color: 'bg-sky-50 text-sky-600' },
  { label: 'Profile Strength', value: '74%', icon: '⚡', color: 'bg-cyan-50 text-cyan-600' },
]

const RECENT_MESSAGES = [
  { company: 'Stripe', role: 'Recruiter', msg: "Hi! We came across your profile and think you'd be a great fit...', time: '2h ago', initials: 'ST', color: 'bg-blue-100 text-blue-700"},
  { company: 'Vercel', role: 'Engineering Lead', msg: 'We are looking for a React developer — your skills match perfectly.', time: '1d ago', initials: 'VC', color: 'bg-indigo-100 text-indigo-700' },
  { company: 'Linear', role: 'CTO', msg: 'Would love to have a quick call this week!', time: '2d ago', initials: 'LN', color: 'bg-sky-100 text-sky-700' },
]

const TIPS = [
  { tip: 'Add an intro video to 3x your profile views', done: false },
  { tip: 'List at least 5 skills to appear in more searches', done: true },
  { tip: 'Set your availability status', done: false },
  { tip: 'Link your portfolio or GitHub', done: true },
]

export default function StudentDashboard() {
  return (
    <div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-10 gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-1">Student Dashboard</div>
            <h1 className="font-sora text-3xl font-bold text-gray-900">Welcome back 👋</h1>
            <p className="text-gray-500 mt-1">Here's how your profile is performing.</p>
          </div>
          <Link to="/create" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-blue-600 text-white hover:bg-blue-700 transition-colors self-start sm:self-auto">
            ✏️ Edit Profile
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {STATS.map((s) => (
            <div key={s.label} className="bg-white border border-blue-100 rounded-2xl p-5 shadow-sm">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg mb-3 ${s.color}`}>
                {s.icon}
              </div>
              <div className="font-sora text-2xl font-bold text-gray-900">{s.value}</div>
              <div className="text-sm text-gray-500 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Recent Messages */}
          <div className="md:col-span-2 bg-white border border-blue-100 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-semibold text-gray-900 text-lg">Recent Messages</h2>
              <Link to="/messages" className="text-sm text-blue-600 font-semibold hover:underline">View all →</Link>
            </div>
            <div className="space-y-4">
              {RECENT_MESSAGES.map((m) => (
                <div key={m.company} className="flex items-start gap-3 pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 ${m.color}`}>
                    {m.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-gray-900">{m.company}</span>
                      <span className="text-xs text-gray-400">{m.time}</span>
                    </div>
                    <div className="text-xs text-gray-400 mb-1">{m.role}</div>
                    <p className="text-sm text-gray-600 truncate">{m.msg}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Profile Strength Tips */}
          <div className="bg-white border border-blue-100 rounded-2xl p-6 shadow-sm">
            <h2 className="font-semibold text-gray-900 text-lg mb-2">Profile Tips</h2>
            <p className="text-sm text-gray-400 mb-5">Complete these to boost visibility</p>
            <div className="space-y-3">
              {TIPS.map((t) => (
                <div key={t.tip} className="flex items-start gap-3">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs shrink-0 mt-0.5 ${t.done ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-400 border border-gray-200'}`}>
                    {t.done ? '✓' : ''}
                  </div>
                  <p className={`text-sm leading-snug ${t.done ? 'text-gray-400 line-through' : 'text-gray-700'}`}>{t.tip}</p>
                </div>
              ))}
            </div>
            {/* Progress bar */}
            <div className="mt-6">
              <div className="flex justify-between text-xs text-gray-500 mb-1.5">
                <span>Profile strength</span>
                <span className="text-blue-600 font-semibold">74%</span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full">
                <div className="h-2 bg-blue-600 rounded-full" style={{ width: '74%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-6 bg-blue-600 rounded-2xl p-7 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-sora font-bold text-lg mb-1">Set yourself as Available</h3>
            <p className="text-blue-100 text-sm">Tell companies you're open to opportunities right now.</p>
          </div>
          <button className="px-5 py-2.5 rounded-xl bg-white text-blue-600 font-bold text-sm hover:bg-blue-50 transition-colors shrink-0">
            Update Availability
          </button>
        </div>
      </div>
      <Footer />
    </div>
  )
}
