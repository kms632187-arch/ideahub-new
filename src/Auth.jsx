import { useState } from 'react'
import { supabase } from './supabase'

export default function Auth({ onLogin }) {
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const inp = {
    width: '100%', background: '#1f2937', color: 'white',
    border: '1px solid #374151', borderRadius: '10px',
    padding: '12px', fontSize: '14px', outline: 'none',
    boxSizing: 'border-box'
  }

  const handleSubmit = async () => {
    setLoading(true)
    setMessage('')

    if (mode === 'signup') {
      const { error } = await supabase.auth.signUp({
        email, password,
        options: { data: { name } }
      })
      if (error) setMessage(error.message)
      else setMessage('Check your email to confirm your account!')
    } else {
      const { data, error } = await supabase.auth.signInWithPassword({
        email, password
      })
      if (error) setMessage(error.message)
      else onLogin(data.user)
    }
    setLoading(false)
  }

  return (
    <div style={{ minHeight: '100vh', background: '#030712', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <div style={{ width: '100%', maxWidth: '420px', background: '#111827', border: '1px solid #1f2937', borderRadius: '20px', padding: '36px' }}>

        <h1 style={{ textAlign: 'center', fontSize: '28px', fontWeight: 'bold', marginBottom: '8px' }}>IdeaHub 🚀</h1>
        <p style={{ textAlign: 'center', color: '#6b7280', marginBottom: '32px', fontSize: '14px' }}>
          {mode === 'login' ? 'Welcome back!' : 'Create your account'}
        </p>

        {message && (
  <div style={{
    background: '#052e16',
    border: '1px solid #16a34a',
    borderRadius: '10px',
    padding: '12px',
    color: '#4ade80',
    marginBottom: '20px',
    fontSize: '13px',
    textAlign: 'center'
  }}>
    {message}
  </div>
)}
         

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {mode === 'signup' && (
            <div>
              <label style={{ color: '#9ca3af', fontSize: '13px', marginBottom: '6px', display: 'block' }}>Full Name</label>
              <input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Ahmed Khan" style={inp} />
            </div>
          )}

          <div>
            <label style={{ color: '#9ca3af', fontSize: '13px', marginBottom: '6px', display: 'block' }}>Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" style={inp} />
          </div>

          <div>
            <label style={{ color: '#9ca3af', fontSize: '13px', marginBottom: '6px', display: 'block' }}>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Min 6 characters" style={inp} />
          </div>

          <button onClick={handleSubmit} disabled={loading} style={{ background: loading ? '#4c1d95' : '#7c3aed', color: 'white', border: 'none', padding: '14px', borderRadius: '10px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', marginTop: '8px' }}>
            {loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Create Account'}
          </button>

          <p style={{ textAlign: 'center', color: '#6b7280', fontSize: '14px' }}>
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <span onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setMessage('') }} style={{ color: '#a78bfa', cursor: 'pointer', fontWeight: 'bold' }}>
              {mode === 'login' ? 'Sign Up' : 'Login'}
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}