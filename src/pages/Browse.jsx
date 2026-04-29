import { useState, useMemo } from 'react'
import { profiles } from '../data/profiles'
import ProfileCard from '../components/ProfileCard'

const FILTERS = ['All', 'Design', 'Engineering', 'Product', 'Marketing', 'Data', 'Available now']

export default function Browse() {
  const [query, setQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = useMemo(() => {
    return profiles.filter((p) => {
      const q = query.toLowerCase()
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.role.toLowerCase().includes(q) ||
        p.skills.some((s) => s.toLowerCase().includes(q))
      const matchesFilter =
        activeFilter === 'All' ||
        (activeFilter === 'Available now' ? p.available : p.category === activeFilter)
      return matchesQuery && matchesFilter
    })
  }, [query, activeFilter])

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="font-sora text-3xl font-bold text-gray-900 tracking-tight mb-1">Browse Talent</h1>
        <p className="text-gray-500">Discover professionals open to new opportunities.</p>
      </div>

      {/* Search */}
      <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-2xl px-4 py-1 mb-6 shadow-sm">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="text-gray-400 shrink-0">
          <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12.5 12.5L16 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name, skill, or role..."
          className="flex-1 py-3 text-sm text-gray-900 outline-none placeholder:text-gray-400 bg-transparent"
        />
        {query && (
          <button onClick={() => setQuery('')} className="text-gray-400 hover:text-gray-600 text-lg leading-none">×</button>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-8">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            className={`px-4 py-1.5 rounded-lg text-xs font-medium border transition-all ${
              activeFilter === f
                ? 'bg-accent-light text-accent border-blue-200'
                : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300 hover:text-gray-700'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Results count */}
      <div className="text-xs text-gray-400 mb-5">
        {filtered.length} {filtered.length === 1 ? 'person' : 'people'} found
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((p) => <ProfileCard key={p.id} profile={p} />)}
        </div>
      ) : (
        <div className="text-center py-20 text-gray-400">
          <div className="text-4xl mb-4">◎</div>
          <div className="text-sm">No results found. Try a different search or filter.</div>
        </div>
      )}
    </div>
  )
}
