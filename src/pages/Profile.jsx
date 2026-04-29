import { useParams, Link, useNavigate } from 'react-router-dom'
import { profiles } from '../data/profiles'

export default function Profile() {
  const { id } = useParams()
  const navigate = useNavigate()
  const profile = profiles.find((p) => p.id === id) || profiles[0]

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-700 mb-8 transition-colors"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        Back
      </button>

      {/* Hero card */}
      <div className="card p-8 mb-6">
        <div className={`w-20 h-20 rounded-2xl flex items-center justify-center font-sora font-bold text-3xl mb-5 ${profile.avatarColor}`}>
          {profile.initials}
        </div>
        <h1 className="font-sora text-2xl font-bold text-gray-900 mb-1">{profile.name}</h1>
        <div className="text-gray-400 mb-5">{profile.role} · {profile.location}</div>
        <div className="flex flex-wrap gap-2 mb-5">
          {profile.skills.map((s) => <span key={s} className="tag">{s}</span>)}
        </div>
        <p className="text-sm text-gray-500 leading-relaxed max-w-2xl mb-7">{profile.bio}</p>
        <div className="flex flex-wrap gap-3">
          <Link to="/messages" className="btn-primary">
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><path d="M2 3a1 1 0 011-1h9a1 1 0 011 1v6a1 1 0 01-1 1H5l-3 2V3z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" /></svg>
            Send Message
          </Link>
          {profile.portfolio && (
            <a href={`https://${profile.portfolio}`} target="_blank" rel="noreferrer" className="btn-outline">
              View Portfolio ↗
            </a>
          )}
          {profile.available && (
            <span className="avail-badge text-sm px-3 py-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Available now
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left col */}
        <div className="flex flex-col gap-6">
          {/* Video */}
          <div className="card p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Intro Video</h2>
            <div className="border-2 border-dashed border-gray-200 rounded-xl h-44 flex flex-col items-center justify-center gap-3 bg-gray-50 text-gray-400">
              <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M5 3l8 5-8 5V3z" fill="white" /></svg>
              </div>
              <span className="text-sm">2:30 · Intro video</span>
            </div>
          </div>

          {/* Details */}
          <div className="card p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Details</h2>
            <div className="space-y-3 text-sm">
              {[
                { label: 'Experience', value: profile.experience },
                { label: 'Salary', value: profile.salary },
                { label: 'Location', value: profile.location },
                { label: 'Availability', value: profile.available ? 'Available now' : 'Not currently available' },
              ].map((row) => (
                <div key={row.label} className="flex justify-between">
                  <span className="text-gray-400">{row.label}</span>
                  <span className="text-gray-900 font-medium">{row.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          {profile.jobs.length > 0 && (
            <div className="card p-6">
              <h2 className="font-semibold text-gray-900 mb-5">Experience</h2>
              <div className="space-y-5">
                {profile.jobs.map((job, i) => (
                  <div key={i} className={i > 0 ? 'pt-5 border-t border-gray-100' : ''}>
                    <div className="font-semibold text-sm text-gray-900">{job.title}</div>
                    <div className="text-xs text-accent mb-2">{job.company} · {job.period}</div>
                    <div className="text-xs text-gray-500 leading-relaxed">{job.description}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right col */}
        <div className="flex flex-col gap-6">
          {profile.projects.length > 0 && (
            <div className="card p-6">
              <h2 className="font-semibold text-gray-900 mb-5">Featured Projects</h2>
              <div className="space-y-4">
                {profile.projects.map((proj, i) => (
                  <div key={i} className="bg-gray-50 rounded-xl p-4">
                    <div className="flex items-start justify-between mb-1.5">
                      <div className="font-semibold text-sm text-gray-900">{proj.title}</div>
                      <span className="tag text-xs ml-2 shrink-0">{proj.year}</span>
                    </div>
                    <p className="text-xs text-gray-500 leading-relaxed">{proj.description}</p>
                    <a href="#" className="text-xs text-accent mt-2 inline-block hover:underline">View case study →</a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Links */}
          <div className="card p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Links</h2>
            <div className="space-y-2">
              {profile.linkedin && (
                <a href={`https://${profile.linkedin}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-gray-500 hover:text-accent transition-colors">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><rect x="1" y="1" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.2" /><path d="M4 6v4M4 4.5v.01M7 10V7.5C7 6.7 7.7 6 8.5 6S10 6.7 10 7.5V10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /></svg>
                  {profile.linkedin}
                </a>
              )}
              {profile.portfolio && (
                <a href={`https://${profile.portfolio}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-gray-500 hover:text-accent transition-colors">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.2" /><path d="M1.5 7h11M7 1.5C5.5 3.5 5.5 10.5 7 12.5M7 1.5C8.5 3.5 8.5 10.5 7 12.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /></svg>
                  {profile.portfolio}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
