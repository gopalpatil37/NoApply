import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { profiles } from '../data/profiles'
import ProfileCard from '../components/ProfileCard'
import Footer from '../components/Footer'

const STEPS = [
  { num: '01', icon: '✦', title: 'Build your profile', desc: 'Showcase your skills, projects, experience, and record a short intro video. Make your work speak for itself.' },
  { num: '02', icon: '◎', title: 'Get discovered', desc: 'Companies browse talent and filter by role, skill, and availability. Your profile works while you focus on what you love.' },
  { num: '03', icon: '◈', title: 'They reach out', desc: 'Interested companies message you directly. You evaluate opportunities on your terms — accept, decline, or explore.' },
]

const TESTIMONIALS = [
  { quote: 'I updated my profile on a Tuesday and had three interviews scheduled by Friday. NoApply completely changed how I think about my career.', name: 'Lena Richter', title: 'Software Engineer · Hired at Stripe', initials: 'LR', color: 'bg-teal-50 text-teal-600' },
  { quote: 'We hired our last three engineers through NoApply. The signal-to-noise ratio is incredible — everyone here actually wants to be reached out to.', name: 'Tom Mehta', title: 'CTO · Founding team at Vercel', initials: 'TM', color: 'bg-amber-50 text-amber-600' },
  { quote: 'No more shotgunning applications into the void. I set my availability, listed my skills, and let the right opportunities find me.', name: 'David Chen', title: 'Product Manager · Now at Linear', initials: 'DC', color: 'bg-pink-50 text-pink-600' },
  { quote: 'Building a remote-first team used to mean posting on 6 different boards. NoApply is the only one where the talent is genuinely interested.', name: 'Sara Okafor', title: 'Head of People · Startup founder', initials: 'SO', color: 'bg-blue-50 text-blue-600' },
]

const STATS = [
  { num: '12,400+', label: 'Professionals' },
  { num: '3,200+', label: 'Companies' },
  { num: '8,900+', label: 'Connections Made' },
  { num: '94%', label: 'Response Rate' },
]

export default function Home() {
  const featured = profiles.filter((p) => p.available).slice(0, 3)

  useEffect(() => {
    if (window.location.hash === '#how-it-works') {
      setTimeout(() => {
        const el = document.getElementById('how-it-works')
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    }
  }, [])

  return (
    <div>
      {/* HERO */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-24 pb-20 text-center">
        <div className="inline-flex items-center gap-2 bg-accent-light text-accent text-xs font-semibold px-4 py-1.5 rounded-full border border-blue-200 mb-8 uppercase tracking-widest">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          The reverse job board
        </div>
        <h1 className="font-sora text-5xl md:text-7xl font-bold tracking-tight text-gray-900 mb-5 leading-none">
          Stop Applying.<br />
          <span className="text-accent">Start Getting Hired.</span>
        </h1>
        <p className="text-lg text-gray-500 max-w-lg mx-auto mb-10 leading-relaxed">
          Showcase your skills and let top companies come to you. No cover letters. No rejections. Just opportunities.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link to="/register" className="btn-primary text-base px-6 py-3">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            Create Profile
          </Link>
          <Link to="/browse" className="btn-outline text-base px-6 py-3">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5" /><path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
            Browse Talent
          </Link>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-10 mt-16 pt-12 border-t border-gray-100">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-sora text-3xl font-bold text-gray-900">{s.num}</div>
              <div className="text-sm text-gray-400 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="border-t border-gray-100" />

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="mb-14">
          <div className="section-label">How it works</div>
          <h2 className="section-title">Three steps to your next role</h2>
          <p className="text-lg text-gray-500 max-w-md">We flip the script. You set the terms, companies come to you.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {STEPS.map((step) => (
            <div key={step.num} className="card p-7">
              <div className="w-9 h-9 rounded-xl bg-accent-light text-accent font-sora font-bold text-sm flex items-center justify-center mb-5">
                {step.num}
              </div>
              <div className="text-3xl mb-3">{step.icon}</div>
              <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="border-t border-gray-100" />

      {/* FEATURED */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="mb-14">
          <div className="section-label">Featured profiles</div>
          <h2 className="section-title">Talent companies are hiring right now</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {featured.map((p) => <ProfileCard key={p.id} profile={p} />)}
        </div>
        <div className="text-center mt-10">
          <Link to="/browse" className="btn-outline">View all talent →</Link>
        </div>
      </section>

      <div className="border-t border-gray-100" />

      {/* TESTIMONIALS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="mb-14">
          <div className="section-label">Testimonials</div>
          <h2 className="section-title">Loved by both sides of the table</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="card p-7">
              <p className="text-sm text-gray-500 leading-relaxed italic mb-6">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-sora font-bold text-xs shrink-0 ${t.color}`}>
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">{t.name}</div>
                  <div className="text-xs text-gray-400 mt-0.5">{t.title}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}