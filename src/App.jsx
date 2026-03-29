import LandingPage from './LandingPage'
import { useState, useEffect } from 'react'
import { supabase } from './supabase'
import { validateIdea } from './groq'
import Auth from './Auth'

function IdeaForm() {
  const [form, setForm] = useState({ title: '', problem: '', solution: '', audience: '', revenue: '' })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [scores, setScores] = useState(null)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async () => {
    if (!form.title) { alert('Please enter a title!'); return }
    setLoading(true); setSuccess(false); setScores(null)
    const aiResult = await validateIdea(form.title, form.problem, form.solution)
    setScores(aiResult)
    await supabase.from('ideas').insert([{ title: form.title, problem: form.problem, solution: form.solution, audience: form.audience, revenue: form.revenue }])
    setLoading(false); setSuccess(true)
    setForm({ title: '', problem: '', solution: '', audience: '', revenue: '' })
  }

  const inp = { width: '100%', background: '#1f2937', color: 'white', border: '1px solid #374151', borderRadius: '10px', padding: '12px', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }
  const lbl = { color: '#9ca3af', fontSize: '13px', marginBottom: '6px', display: 'block' }

  return (
    <div style={{ padding: '40px 20px' }}>
      <p style={{ textAlign: 'center', color: '#6b7280', marginBottom: '40px' }}>Submit your idea and get AI validation</p>

      {success && <div style={{ maxWidth: '560px', margin: '0 auto 24px', background: '#052e16', border: '1px solid #16a34a', borderRadius: '10px', padding: '16px', color: '#4ade80', textAlign: 'center' }}>Idea submitted successfully! 🎉</div>}

      {scores && (
        <div style={{ maxWidth: '560px', margin: '0 auto 24px', background: '#111827', border: '1px solid #1f2937', borderRadius: '20px', padding: '28px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '20px', color: '#a78bfa' }}>AI Results ✨</h2>
          {[
            { label: 'Market Demand', value: scores.market, color: '#7c3aed' },
            { label: 'Competition', value: scores.competition, color: '#e85d75' },
            { label: 'Feasibility', value: scores.feasibility, color: '#3dd68c' },
            { label: 'Profit Potential', value: scores.profit, color: '#fbbf24' },
          ].map((item) => (
            <div key={item.label} style={{ marginBottom: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ fontSize: '13px', color: '#9ca3af' }}>{item.label}</span>
                <span style={{ fontSize: '13px', color: 'white', fontWeight: 'bold' }}>{item.value}/10</span>
              </div>
              <div style={{ background: '#374151', borderRadius: '100px', height: '8px' }}>
                <div style={{ width: (item.value * 10) + '%', height: '100%', background: item.color, borderRadius: '100px' }} />
              </div>
            </div>
          ))}
          <p style={{ marginTop: '16px', color: '#9ca3af', fontSize: '14px' }}>{scores.summary}</p>

          {scores.pros && (
            <div style={{ marginTop: '20px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: 'bold', color: '#3dd68c', marginBottom: '10px' }}>✅ Strengths</h3>
              {scores.pros.map((p, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '8px' }}>
                  <span style={{ color: '#3dd68c' }}>•</span>
                  <span style={{ fontSize: '13px', color: '#d1d5db', lineHeight: '1.5' }}>{p}</span>
                </div>
              ))}
            </div>
          )}

          {scores.cons && (
            <div style={{ marginTop: '16px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: 'bold', color: '#e85d75', marginBottom: '10px' }}>⚠️ Weaknesses</h3>
              {scores.cons.map((c, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '8px' }}>
                  <span style={{ color: '#e85d75' }}>•</span>
                  <span style={{ fontSize: '13px', color: '#d1d5db', lineHeight: '1.5' }}>{c}</span>
                </div>
              ))}
            </div>
          )}

          {scores.suggestions && (
            <div style={{ marginTop: '16px', background: '#0d1117', borderRadius: '12px', padding: '16px', border: '1px solid #1f2937' }}>
              <h3 style={{ fontSize: '14px', fontWeight: 'bold', color: '#fbbf24', marginBottom: '10px' }}>💡 Suggestions</h3>
              {scores.suggestions.map((s, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '8px' }}>
                  <span style={{ color: '#fbbf24', fontWeight: 'bold', fontSize: '13px' }}>{i + 1}.</span>
                  <span style={{ fontSize: '13px', color: '#d1d5db', lineHeight: '1.5' }}>{s}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div style={{ maxWidth: '560px', margin: '0 auto', background: '#111827', padding: '36px', borderRadius: '20px', border: '1px solid #1f2937', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div><label style={lbl}>Idea Title</label><input name="title" value={form.title} onChange={handleChange} placeholder="e.g. AI Resume Builder" style={inp} /></div>
        <div><label style={lbl}>What problem does it solve?</label><textarea name="problem" value={form.problem} onChange={handleChange} placeholder="Describe the problem..." style={{ ...inp, height: '90px', resize: 'none' }} /></div>
        <div><label style={lbl}>Your solution</label><textarea name="solution" value={form.solution} onChange={handleChange} placeholder="How does your idea solve it?" style={{ ...inp, height: '90px', resize: 'none' }} /></div>
        <div><label style={lbl}>Target audience</label><input name="audience" value={form.audience} onChange={handleChange} placeholder="e.g. University students" style={inp} /></div>
        <div><label style={lbl}>Revenue model</label><input name="revenue" value={form.revenue} onChange={handleChange} placeholder="e.g. Subscription, Ads, Freemium" style={inp} /></div>
        <button onClick={handleSubmit} disabled={loading} style={{ background: loading ? '#4c1d95' : '#7c3aed', color: 'white', border: 'none', padding: '14px', borderRadius: '10px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}>
          {loading ? 'Analyzing with AI... ✨' : 'Submit & Validate Idea 🚀'}
        </button>
      </div>
    </div>
  )
}

function CoFounder() {
  const [profiles, setProfiles] = useState([])
  const [form, setForm] = useState({ name: '', role: '', skills: '', contact: '' })
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    supabase.from('profiles').select('*').then(({ data }) => {
      if (data) setProfiles(data)
    })
  }, [])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSave = async () => {
    if (!form.name) { alert('Please enter your name!'); return }
    await supabase.from('profiles').insert([form])
    setProfiles([...profiles, form])
    setSaved(true)
    setForm({ name: '', role: '', skills: '', contact: '' })
  }

  const inp = { width: '100%', background: '#1f2937', color: 'white', border: '1px solid #374151', borderRadius: '10px', padding: '12px', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }
  const lbl = { color: '#9ca3af', fontSize: '13px', marginBottom: '6px', display: 'block' }

  return (
    <div style={{ padding: '40px 20px', maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ background: '#111827', border: '1px solid #1f2937', borderRadius: '20px', padding: '28px', marginBottom: '40px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px' }}>Join as Co-Founder 🤝</h2>
        {saved && <div style={{ background: '#052e16', border: '1px solid #16a34a', borderRadius: '10px', padding: '12px', color: '#4ade80', marginBottom: '16px', textAlign: 'center' }}>Profile saved! 🎉</div>}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div><label style={lbl}>Your Name</label><input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Ahmed Khan" style={inp} /></div>
          <div>
            <label style={lbl}>Your Role</label>
            <select name="role" value={form.role} onChange={handleChange} style={{ ...inp }}>
              <option value="">Select your role</option>
              <option>Developer</option>
              <option>Designer</option>
              <option>Marketer</option>
              <option>Investor</option>
            </select>
          </div>
          <div><label style={lbl}>Your Skills</label><input name="skills" value={form.skills} onChange={handleChange} placeholder="e.g. React, Python, Marketing" style={inp} /></div>
          <div><label style={lbl}>Contact (email or phone)</label><input name="contact" value={form.contact} onChange={handleChange} placeholder="e.g. ahmed@email.com" style={inp} /></div>
          <button onClick={handleSave} style={{ background: '#7c3aed', color: 'white', border: 'none', padding: '14px', borderRadius: '10px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}>
            Save Profile 🚀
          </button>
        </div>
      </div>

      <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px' }}>People Looking to Collaborate 👥</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
        {profiles.map((p, i) => (
          <div key={i} style={{ background: '#111827', border: '1px solid #1f2937', borderRadius: '14px', padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#7c3aed', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                {p.name ? p.name[0].toUpperCase() : '?'}
              </div>
              <div>
                <div style={{ fontWeight: 'bold' }}>{p.name}</div>
                <div style={{ fontSize: '12px', color: '#9ca3af' }}>{p.role}</div>
              </div>
            </div>
            <div style={{ fontSize: '13px', color: '#9ca3af', marginBottom: '8px' }}>Skills: {p.skills}</div>
            <div style={{ fontSize: '13px', color: '#6b7280' }}>Contact: {p.contact}</div>
          </div>
        ))}
        {profiles.length === 0 && <p style={{ color: '#6b7280', fontSize: '14px' }}>No profiles yet — be the first!</p>}
      </div>
    </div>
  )
}

function App() {
  const [page, setPage] = useState('landing')
  const [user, setUser] = useState(null)
  const [checkingAuth, setCheckingAuth] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null)
      setCheckingAuth(false)
    })
  }, [])

  if (page === 'landing') return <LandingPage onGetStarted={() => setPage('home')} />
  if (checkingAuth) return <div style={{ minHeight: '100vh', background: '#030712', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>Loading...</div>
  if (!user) return <Auth onLogin={setUser} />

  return (
    <div style={{ minHeight: '100vh', background: '#030712', color: 'white' }}>
      <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 32px', borderBottom: '1px solid #1f2937' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 'bold' }}>IdeaHub 🚀</h1>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <button onClick={() => setPage('home')} style={{ background: page === 'home' ? '#7c3aed' : 'transparent', color: 'white', border: '1px solid #374151', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer' }}>
            Submit Idea
          </button>
          <button onClick={() => setPage('collab')} style={{ background: page === 'collab' ? '#7c3aed' : 'transparent', color: 'white', border: '1px solid #374151', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer' }}>
            Find Co-Founder
          </button>
          <span style={{ color: '#9ca3af', fontSize: '13px' }}>{user?.email}</span>
          <button onClick={async () => { await supabase.auth.signOut(); setUser(null) }} style={{ background: '#dc2626', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontSize: '13px' }}>
            Logout
          </button>
        </div>
      </nav>

      {page === 'home' ? <IdeaForm /> : <CoFounder />}
    </div>
  )
}

export default App
