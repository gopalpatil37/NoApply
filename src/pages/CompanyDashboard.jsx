import { Link } from 'react-router-dom'
import Footer from '../components/Footer'

const STATS = [
  { label: 'Talent Browsed', value: '384', icon: '🔍', color: 'bg-blue-50 text-blue-600' },
  { label: 'Profiles Saved', value: '21', icon: '🔖', color: 'bg-indigo-50 text-indigo-600' },
  { label: 'Messages Sent', value: '13', icon: '✉️', color: 'bg-sky-50 text-sky-600' },
  { label: 'Interviews Scheduled', value: '4', icon: '📅', color: 'bg-cyan-50 text-cyan-600' },
]

const CANDIDATES = [
  { name: 'Lena Richter', role: 'Software Engineer', skills: ['React', 'Node.js', 'TypeScript'], available: true, initials: 'LR', color: 'bg-blue-100 text-blue-700' },
  { name: 'David Chen', role: 'Product Manager', skills: ['Strategy', 'Figma', 'SQL'], available: true, initials: 'DC', color: 'bg-indigo-100 text-indigo-700' },
  { name: 'Aisha Patel', role: 'Data Scientist', skills: ['Python', 'ML', 'Pandas'], available: false, initials: 'AP', color: 'bg-sky-100 text-sky-700' },
]

const PIPELINE = [
  { name: 'Lena Richter', stage: 'Interview', date: 'Apr 21', color: 'bg-blue-100 text-blue-700', initials: 'LR' },
  { name: 'Tom Hassan', stage: 'Messaged', date: 'Apr 18', color: 'bg-gray-100 text-gray-600', initials: 'TH' },
  { name: 'Sara Okafor', stage: 'Offer Sent', date: 'Apr 15', color: 'bg-green-100 text-green-700', initials: 'SO' },
]

const stageBadge = (stage) => {
  const map = {
    'Messaged': 'bg-yellow-100 text-yellow-700',
    'Interview': 'bg-blue-100 text-blue-700',
    'Offer Sent': 'bg-green-100 text-green-700',
  }
  return map[stage] || 'bg-gray-100 text-gray-600'
}

export default function CompanyDashboard() {
  return (
    <div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-10 gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-1">Company Dashboard</div>
            <h1 className="font-sora text-3xl font-bold text-gray-900">Your Hiring Pipeline</h1>
            <p className="text-gray-500 mt-1">Discover and connect with top talent.</p>
          </div>
          <Link to="/browse" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-blue-600 text-white hover:bg-blue-700 transition-colors self-start sm:self-auto">
            🔍 Browse Talent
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
          {/* Recommended Talent */}
          <div className="md:col-span-2 bg-white border border-blue-100 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-semibold text-gray-900 text-lg">Recommended Talent</h2>
              <Link to="/browse" className="text-sm text-blue-600 font-semibold hover:underline">Browse all →</Link>
            </div>
            <div className="space-y-4">
              {CANDIDATES.map((c) => (
                <div key={c.name} className="flex items-start gap-3 pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 ${c.color}`}>
                    {c.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-semibold text-gray-900">{c.name}</span>
                      {c.available && (
                        <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          Available
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-gray-400 mb-2">{c.role}</div>
                    <div className="flex gap-1.5 flex-wrap">
                      {c.skills.map((s) => (
                        <span key={s} className="text-xs px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 font-medium">{s}</span>
                      ))}
                    </div>
                  </div>
                  <button className="text-xs font-semibold px-3 py-1.5 rounded-lg border-2 border-blue-200 text-blue-600 hover:bg-blue-50 transition-colors shrink-0">
                    Message
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Hiring Pipeline */}
          <div className="bg-white border border-blue-100 rounded-2xl p-6 shadow-sm">
            <h2 className="font-semibold text-gray-900 text-lg mb-5">Hiring Pipeline</h2>
            <div className="space-y-4">
              {PIPELINE.map((p) => (
                <div key={p.name} className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 ${p.color}`}>
                    {p.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-gray-900">{p.name}</div>
                    <div className="text-xs text-gray-400">{p.date}</div>
                  </div>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg ${stageBadge(p.stage)}`}>
                    {p.stage}
                  </span>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-2 rounded-xl border-2 border-dashed border-blue-200 text-blue-600 text-sm font-semibold hover:bg-blue-50 transition-colors">
              + Add Candidate
            </button>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="mt-6 bg-blue-600 rounded-2xl p-7 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-sora font-bold text-lg mb-1">Find your next great hire</h3>
            <p className="text-blue-100 text-sm">Browse 12,400+ professionals actively open to new roles.</p>
          </div>
          <Link to="/browse" className="px-5 py-2.5 rounded-xl bg-white text-blue-600 font-bold text-sm hover:bg-blue-50 transition-colors shrink-0">
            Browse Talent →
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  )
}
