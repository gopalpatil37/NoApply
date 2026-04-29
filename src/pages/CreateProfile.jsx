import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const STEPS = ['Basic Info', 'Skills', 'Experience', 'Video']

function Step1({ data, onChange }) {
  return (
    <div>
      <h2 className="font-sora text-xl font-bold text-gray-900 mb-1">Tell us about yourself</h2>
      <p className="text-sm text-gray-400 mb-7">This is the first thing companies see.</p>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="field-label">First name</label>
          <input className="field-input" placeholder="Sarah" value={data.firstName} onChange={e => onChange('firstName', e.target.value)} />
        </div>
        <div>
          <label className="field-label">Last name</label>
          <input className="field-input" placeholder="Johnson" value={data.lastName} onChange={e => onChange('lastName', e.target.value)} />
        </div>
      </div>
      <div className="mb-4">
        <label className="field-label">Professional title</label>
        <input className="field-input" placeholder="Senior Product Designer" value={data.title} onChange={e => onChange('title', e.target.value)} />
      </div>
      <div className="mb-4">
        <label className="field-label">Location</label>
        <input className="field-input" placeholder="San Francisco, CA" value={data.location} onChange={e => onChange('location', e.target.value)} />
      </div>
      <div className="mb-4">
        <label className="field-label">Short bio</label>
        <textarea className="field-input min-h-[90px] resize-y" placeholder="Tell companies who you are and what makes you unique..." value={data.bio} onChange={e => onChange('bio', e.target.value)} />
      </div>
      <div>
        <label className="field-label">LinkedIn URL</label>
        <input className="field-input" placeholder="linkedin.com/in/yourname" value={data.linkedin} onChange={e => onChange('linkedin', e.target.value)} />
      </div>
    </div>
  )
}

function Step2({ data, onChange }) {
  const [skillInput, setSkillInput] = useState('')
  const addSkill = () => {
    if (skillInput.trim() && !data.skills.includes(skillInput.trim())) {
      onChange('skills', [...data.skills, skillInput.trim()])
      setSkillInput('')
    }
  }
  const removeSkill = (s) => onChange('skills', data.skills.filter(x => x !== s))

  return (
    <div>
      <h2 className="font-sora text-xl font-bold text-gray-900 mb-1">Your skills</h2>
      <p className="text-sm text-gray-400 mb-7">Add the skills you want to be found for. These power search.</p>
      <div className="mb-4">
        <label className="field-label">Primary role</label>
        <select className="field-input" value={data.role} onChange={e => onChange('role', e.target.value)}>
          <option>Product Designer</option><option>Software Engineer</option>
          <option>Product Manager</option><option>Data Scientist</option><option>Marketing</option>
        </select>
      </div>
      <div className="mb-4">
        <label className="field-label">Years of experience</label>
        <select className="field-input" value={data.experience} onChange={e => onChange('experience', e.target.value)}>
          <option>0–1 years</option><option>1–3 years</option><option>3–5 years</option>
          <option>5–10 years</option><option>10+ years</option>
        </select>
      </div>
      <div className="mb-4">
        <label className="field-label">Skills (press Enter or Add)</label>
        <div className="flex gap-2 mb-2">
          <input
            className="field-input flex-1"
            placeholder="e.g. Figma, TypeScript..."
            value={skillInput}
            onChange={e => setSkillInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addSkill() } }}
          />
          <button type="button" onClick={addSkill} className="btn-outline btn-sm px-4">Add</button>
        </div>
        <div className="flex flex-wrap gap-2 min-h-[36px]">
          {data.skills.map(s => (
            <span key={s} className="inline-flex items-center gap-1.5 bg-accent-light text-accent text-xs font-medium px-3 py-1 rounded-lg">
              {s}
              <button type="button" onClick={() => removeSkill(s)} className="text-accent hover:text-blue-800 text-base leading-none">×</button>
            </span>
          ))}
        </div>
      </div>
      <div className="mb-4">
        <label className="field-label">Availability</label>
        <select className="field-input" value={data.availability} onChange={e => onChange('availability', e.target.value)}>
          <option>Available now</option><option>Available in 1 month</option>
          <option>Available in 3 months</option><option>Not currently looking</option>
          <option>Open to freelance only</option>
        </select>
      </div>
      <div>
        <label className="field-label">Desired salary (optional)</label>
        <input className="field-input" placeholder="$120k – $160k" value={data.salary} onChange={e => onChange('salary', e.target.value)} />
      </div>
    </div>
  )
}

function Step3({ data, onChange }) {
  return (
    <div>
      <h2 className="font-sora text-xl font-bold text-gray-900 mb-1">Work & projects</h2>
      <p className="text-sm text-gray-400 mb-7">Add your most relevant experience and proudest work.</p>
      <div className="bg-gray-50 rounded-xl p-5 mb-5">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="field-label">Job title</label>
            <input className="field-input bg-white" placeholder="Senior Designer" value={data.jobTitle} onChange={e => onChange('jobTitle', e.target.value)} />
          </div>
          <div>
            <label className="field-label">Company</label>
            <input className="field-input bg-white" placeholder="Notion" value={data.company} onChange={e => onChange('company', e.target.value)} />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="field-label">Start date</label>
            <input className="field-input bg-white" placeholder="Jan 2022" value={data.startDate} onChange={e => onChange('startDate', e.target.value)} />
          </div>
          <div>
            <label className="field-label">End date</label>
            <input className="field-input bg-white" placeholder="Dec 2024 or Present" value={data.endDate} onChange={e => onChange('endDate', e.target.value)} />
          </div>
        </div>
        <div>
          <label className="field-label">Description</label>
          <textarea className="field-input bg-white min-h-[80px] resize-y" placeholder="What did you build and what was the impact?" value={data.jobDesc} onChange={e => onChange('jobDesc', e.target.value)} />
        </div>
      </div>
      <div className="mb-4">
        <label className="field-label">Featured project title</label>
        <input className="field-input" placeholder="Design System v2.0" value={data.projectTitle} onChange={e => onChange('projectTitle', e.target.value)} />
      </div>
      <div className="mb-4">
        <label className="field-label">Project description</label>
        <textarea className="field-input min-h-[80px] resize-y" placeholder="What did you build, your role, and the outcome..." value={data.projectDesc} onChange={e => onChange('projectDesc', e.target.value)} />
      </div>
      <div>
        <label className="field-label">Project URL (optional)</label>
        <input className="field-input" placeholder="yourportfolio.com/project" value={data.projectUrl} onChange={e => onChange('projectUrl', e.target.value)} />
      </div>
    </div>
  )
}

function Step4({ data, onChange }) {
  return (
    <div>
      <h2 className="font-sora text-xl font-bold text-gray-900 mb-1">Intro video</h2>
      <p className="text-sm text-gray-400 mb-7">Optional but powerful — candidates with videos get 3× more messages.</p>
      <div className="border-2 border-dashed border-gray-200 rounded-xl p-10 text-center text-gray-400 mb-6 hover:border-accent hover:bg-accent-light transition-colors cursor-pointer">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" className="mx-auto mb-3"><circle cx="20" cy="20" r="18" stroke="#d1d5db" strokeWidth="1.5" /><path d="M16 13l10 7-10 7V13z" fill="#d1d5db" /></svg>
        <div className="text-sm font-medium text-gray-500 mb-1">Upload a video</div>
        <div className="text-xs">MP4, MOV, or WebM · Max 100MB · 60–90 seconds recommended</div>
      </div>
      <div className="flex items-center gap-3 mb-6">
        <div className="h-px flex-1 bg-gray-200" /><span className="text-xs text-gray-400">or</span><div className="h-px flex-1 bg-gray-200" />
      </div>
      <div>
        <label className="field-label">Paste a Loom or YouTube link</label>
        <input className="field-input" placeholder="https://loom.com/share/..." value={data.videoUrl} onChange={e => onChange('videoUrl', e.target.value)} />
      </div>
      <div className="mt-5 bg-accent-light border border-blue-200 rounded-xl p-4 text-sm text-accent">
        <strong>Tips for a great intro video:</strong> Keep it under 2 minutes. Show your personality. Briefly mention your skills, what you're looking for, and what makes you unique.
      </div>
    </div>
  )
}

export default function CreateProfile() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [done, setDone] = useState(false)
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', title: '', location: '', bio: '', linkedin: '',
    role: 'Product Designer', experience: '3–5 years', skills: ['Figma', 'UX Research'],
    availability: 'Available now', salary: '',
    jobTitle: '', company: '', startDate: '', endDate: '', jobDesc: '',
    projectTitle: '', projectDesc: '', projectUrl: '',
    videoUrl: '',
  })

  const update = (key, val) => setFormData(prev => ({ ...prev, [key]: val }))

  const stepComponents = [
    <Step1 data={formData} onChange={update} />,
    <Step2 data={formData} onChange={update} />,
    <Step3 data={formData} onChange={update} />,
    <Step4 data={formData} onChange={update} />,
  ]

  if (done) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-5">🎉</div>
        <h2 className="font-sora text-2xl font-bold text-gray-900 mb-3">You're live!</h2>
        <p className="text-gray-500 mb-8">Your profile is now visible to thousands of companies. Sit back and let them come to you.</p>
        <div className="flex gap-3 justify-center">
          <button onClick={() => navigate('/profile/1')} className="btn-primary">View your profile</button>
          <button onClick={() => navigate('/messages')} className="btn-outline">Check messages</button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-xl mx-auto px-4 py-10">
      <div className="mb-2">
        <h1 className="font-sora text-2xl font-bold text-gray-900 mb-1">Create your profile</h1>
        <p className="text-sm text-gray-400">It takes about 5 minutes. Companies reach out once you're live.</p>
      </div>

      {/* Progress */}
      <div className="flex items-start gap-0 my-8">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-start flex-1">
            <div className="flex flex-col items-center gap-1.5">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                i < step ? 'bg-accent text-white' : i === step ? 'bg-accent text-white ring-4 ring-accent/20' : 'bg-gray-200 text-gray-400'
              }`}>
                {i < step ? '✓' : i + 1}
              </div>
              <span className={`text-[10px] font-medium whitespace-nowrap ${i === step ? 'text-accent' : 'text-gray-400'}`}>{s}</span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`h-px flex-1 mt-3.5 mx-1 transition-colors ${i < step ? 'bg-accent' : 'bg-gray-200'}`} />
            )}
          </div>
        ))}
      </div>

      <div className="card p-8">
        {stepComponents[step]}
        <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-100">
          <button
            onClick={() => step > 0 && setStep(s => s - 1)}
            className={`btn-outline ${step === 0 ? 'opacity-0 pointer-events-none' : ''}`}
          >
            ← Back
          </button>
          <button
            onClick={() => step < STEPS.length - 1 ? setStep(s => s + 1) : setDone(true)}
            className="btn-primary"
          >
            {step < STEPS.length - 1 ? 'Continue →' : 'Publish Profile 🎉'}
          </button>
        </div>
      </div>
    </div>
  )
}
