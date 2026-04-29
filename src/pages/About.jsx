import Footer from '../components/Footer'

export default function About() {
  return (
    <div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">About Us</div>
          <h1 className="font-sora text-4xl font-bold text-gray-900 mb-4">
            We're fixing how hiring works
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            NoApply was built because the traditional job search is broken.
            Students spend months applying and hearing nothing back.
            We flipped the model.
          </p>
        </div>

        {/* Mission */}
        <div className="bg-blue-600 rounded-2xl p-10 text-white text-center mb-12">
          <h2 className="font-sora text-2xl font-bold mb-3">Our Mission</h2>
          <p className="text-blue-100 text-lg max-w-xl mx-auto leading-relaxed">
            To give every student and fresher the power to get discovered
            by the right company — without writing a single cover letter.
          </p>
        </div>

        {/* Story */}
        <div className="bg-white border border-blue-100 rounded-2xl p-8 mb-8 shadow-sm">
          <h2 className="font-sora text-2xl font-bold text-gray-900 mb-4">The Story</h2>
          <div className="space-y-4 text-gray-500 leading-relaxed">
            <p>
              We saw thousands of talented students spending hours crafting
              cover letters, filling out lengthy application forms, and waiting
              weeks only to receive automated rejection emails.
            </p>
            <p>
              Meanwhile, companies were drowning in irrelevant applications
              and struggling to find the right people.
            </p>
            <p>
              So we built NoApply — a reverse job board where students
              showcase their skills, projects, and availability, and companies
              come to them directly.
            </p>
            <p>
              No more applying. No more rejections. Just real connections
              between talented people and great companies.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 mb-12">
          {[
            { value: '12,000+', label: 'Students' },
            { value: '500+', label: 'Companies' },
            { value: '8,000+', label: 'Hired' },
          ].map((s) => (
            <div key={s.label} className="bg-white border border-blue-100 rounded-2xl p-6 text-center shadow-sm">
              <div className="font-sora text-3xl font-bold text-blue-600 mb-1">{s.value}</div>
              <div className="text-sm text-gray-500">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Values */}
        <div className="bg-white border border-blue-100 rounded-2xl p-8 shadow-sm">
          <h2 className="font-sora text-2xl font-bold text-gray-900 mb-6">Our Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { icon: '🎯', title: 'Student First', desc: 'Every decision we make is in the best interest of the student.' },
              { icon: '🔍', title: 'Transparency', desc: 'No hidden algorithms. No pay to play. Merit wins.' },
              { icon: '⚡', title: 'Speed', desc: 'Get discovered faster. Less waiting, more doing.' },
              { icon: '🤝', title: 'Real Connections', desc: 'We believe hiring should feel human, not transactional.' },
            ].map((v) => (
              <div key={v.title} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-lg shrink-0">
                  {v.icon}
                </div>
                <div>
                  <div className="font-semibold text-gray-900 mb-1">{v.title}</div>
                  <div className="text-sm text-gray-500">{v.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}