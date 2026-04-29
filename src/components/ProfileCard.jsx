import { Link } from 'react-router-dom'

export default function ProfileCard({ profile }) {
  return (
    <div className="card p-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group">
      <div className="flex items-center gap-3 mb-3">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-sora font-bold text-base shrink-0 ${profile.avatarColor}`}>
          {profile.initials}
        </div>
        <div>
          <div className="font-semibold text-gray-900 text-sm">{profile.name}</div>
          <div className="text-xs text-gray-400 mt-0.5">{profile.role}</div>
        </div>
      </div>

      <p className="text-xs text-gray-500 leading-relaxed mb-3 line-clamp-2">{profile.pitch}</p>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {profile.skills.slice(0, 3).map((s) => (
          <span key={s} className="tag">{s}</span>
        ))}
        {profile.skills.length > 3 && (
          <span className="tag">+{profile.skills.length - 3}</span>
        )}
      </div>

      <div className="flex items-center justify-between">
        {profile.available ? (
          <span className="avail-badge">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Available now
          </span>
        ) : (
          <span className="text-xs text-gray-400">Not available</span>
        )}
        <Link
          to={`/profile/${profile.id}`}
          className="btn-outline btn-sm text-xs"
          onClick={(e) => e.stopPropagation()}
        >
          View Profile
        </Link>
      </div>
    </div>
  )
}
