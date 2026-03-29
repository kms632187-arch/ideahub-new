import { useState, useEffect } from 'react'

export default function LandingPage({ onGetStarted }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setTimeout(() => setVisible(true), 100)
    const handleMouse = (e) => setMousePos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', handleMouse)
    return () => window.removeEventListener('mousemove', handleMouse)
  }, [])

  const features = [
    { icon: '🧠', title: 'AI Validation', desc: 'Get scored on market demand, feasibility, competition & profit potential instantly.' },
    { icon: '💡', title: 'Pros & Cons', desc: 'Understand what makes your idea strong and what risks you need to address.' },
    { icon: '🤝', title: 'Find Co-Founders', desc: 'Connect with developers, designers, marketers and investors who share your vision.' },
    { icon: '🌍', title: 'Community Ideas', desc: 'Browse ideas from founders worldwide and vote on the most promising ones.' },
  ]

  const stats = [
    { value: '500+', label: 'Ideas Submitted' },
    { value: '120+', label: 'Co-Founders Matched' },
    { value: '4', label: 'AI Scores Per Idea' },
    { value: '100%', label: 'Free to Start' },
  ]

  return (
    <div style={{
      minHeight: '100vh',
      background: '#030712',
      color: 'white',
      fontFamily: "'Syne', sans-serif",
      overflow: 'hidden',
      position: 'relative',
    }}>
      {/* Google Font */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .hero-title {
          font-size: clamp(48px, 8vw, 96px);
          font-weight: 800;
          line-height: 1.0;
          letter-spacing: -3px;
          font-family: 'Syne', sans-serif;
        }

        .glow-orb {
          position: fixed;
          width: 600px;
          height: 600px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%);
          pointer-events: none;
          transform: translate(-50%, -50%);
          transition: left 0.8s ease, top 0.8s ease;
          z-index: 0;
        }

        .fade-up {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .fade-up.visible {
          opacity: 1;
          transform: translateY(0px);
        }

        .feature-card {
          background: #0d1117;
          border: 1px solid #1f2937;
          border-radius: 20px;
          padding: 28px;
          transition: border-color 0.3s, transform 0.3s;
          cursor: default;
        }
        .feature-card:hover {
          border-color: #7c3aed;
          transform: translateY(-4px);
        }

        .cta-btn {
          background: #7c3aed;
          color: white;
          border: none;
          padding: 16px 40px;
          border-radius: 14px;
          font-size: 17px;
          font-weight: 700;
          cursor: pointer;
          font-family: 'Syne', sans-serif;
          letter-spacing: -0.3px;
          transition: background 0.2s, transform 0.2s, box-shadow 0.2s;
          box-shadow: 0 0 30px rgba(124,58,237,0.3);
        }
        .cta-btn:hover {
          background: #6d28d9;
          transform: scale(1.04);
          box-shadow: 0 0 50px rgba(124,58,237,0.5);
        }

        .stat-card {
          text-align: center;
          padding: 24px;
          border: 1px solid #1f2937;
          border-radius: 16px;
          background: #0d1117;
        }

        .tag {
          display: inline-block;
          background: rgba(124,58,237,0.15);
          border: 1px solid rgba(124,58,237,0.3);
          color: #a78bfa;
          padding: 6px 14px;
          border-radius: 100px;
          font-size: 13px;
          font-weight: 600;
          margin-bottom: 24px;
          font-family: 'DM Sans', sans-serif;
        }

        .grid-bg {
          position: absolute;
          inset: 0;
          background-image: linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
          background-size: 60px 60px;
          pointer-events: none;
        }

        .noise {
          position: fixed;
          inset: 0;
          pointer-events: none;
          opacity: 0.03;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
          z-index: 999;
        }
      `}</style>

      {/* Noise overlay */}
      <div className="noise" />

      {/* Mouse glow */}
      <div className="glow-orb" style={{ left: mousePos.x, top: mousePos.y }} />

      {/* Grid background */}
      <div className="grid-bg" />

      {/* NAV */}
      <nav style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '20px 40px', borderBottom: '1px solid #111827',
        position: 'relative', zIndex: 10,
        backdropFilter: 'blur(10px)',
      }}>
        <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: '20px', letterSpacing: '-0.5px' }}>
          Idea<span style={{ color: '#7c3aed' }}>Hub</span> 🚀
        </div>
        <button className="cta-btn" style={{ padding: '10px 24px', fontSize: '14px' }} onClick={onGetStarted}>
          Get Started →
        </button>
      </nav>

      {/* HERO */}
      <section style={{
        maxWidth: '900px', margin: '0 auto',
        padding: '100px 24px 80px',
        textAlign: 'center',
        position: 'relative', zIndex: 10,
      }}>
        <div className={`fade-up ${visible ? 'visible' : ''}`} style={{ transitionDelay: '0.1s' }}>
          <div className="tag">✦ AI-Powered Idea Validation</div>
        </div>

        <div className={`fade-up ${visible ? 'visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
          <h1 className="hero-title">
            Validate your<br />
            <span style={{
              background: 'linear-gradient(135deg, #7c3aed, #a78bfa, #ec4899)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>startup idea</span><br />
            in seconds.
          </h1>
        </div>

        <div className={`fade-up ${visible ? 'visible' : ''}`} style={{ transitionDelay: '0.35s' }}>
          <p style={{
            fontFamily: 'DM Sans', fontSize: '18px', color: '#6b7280',
            maxWidth: '560px', margin: '28px auto 40px', lineHeight: 1.7, fontWeight: 300,
          }}>
            Submit your idea, get AI scores, pros & cons, and connect with co-founders — all in one place.
          </p>
        </div>

        <div className={`fade-up ${visible ? 'visible' : ''}`} style={{ transitionDelay: '0.45s', display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="cta-btn" onClick={onGetStarted}>
            Validate My Idea 🚀
          </button>
          <button style={{
            background: 'transparent', color: '#9ca3af',
            border: '1px solid #1f2937', padding: '16px 32px',
            borderRadius: '14px', fontSize: '15px', cursor: 'pointer',
            fontFamily: 'Syne', fontWeight: 600,
            transition: 'border-color 0.2s, color 0.2s',
          }}
            onMouseEnter={e => { e.target.style.borderColor = '#374151'; e.target.style.color = 'white' }}
            onMouseLeave={e => { e.target.style.borderColor = '#1f2937'; e.target.style.color = '#9ca3af' }}
            onClick={onGetStarted}
          >
            Find Co-Founders
          </button>
        </div>
      </section>

      {/* STATS */}
      <section style={{
        maxWidth: '800px', margin: '0 auto 80px',
        padding: '0 24px',
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
        gap: '16px', position: 'relative', zIndex: 10,
      }}>
        {stats.map((s, i) => (
          <div key={i} className="stat-card">
            <div style={{ fontFamily: 'Syne', fontSize: '32px', fontWeight: 800, color: '#a78bfa' }}>{s.value}</div>
            <div style={{ fontFamily: 'DM Sans', fontSize: '13px', color: '#6b7280', marginTop: '4px' }}>{s.label}</div>
          </div>
        ))}
      </section>

      {/* FEATURES */}
      <section style={{
        maxWidth: '860px', margin: '0 auto 100px',
        padding: '0 24px', position: 'relative', zIndex: 10,
      }}>
        <h2 style={{
          fontFamily: 'Syne', fontSize: '36px', fontWeight: 800,
          textAlign: 'center', marginBottom: '12px', letterSpacing: '-1px',
        }}>
          Everything you need to<br /><span style={{ color: '#7c3aed' }}>launch faster</span>
        </h2>
        <p style={{ textAlign: 'center', color: '#6b7280', fontFamily: 'DM Sans', marginBottom: '48px', fontSize: '16px' }}>
          Stop guessing. Start validating.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '20px' }}>
          {features.map((f, i) => (
            <div key={i} className="feature-card">
              <div style={{ fontSize: '32px', marginBottom: '14px' }}>{f.icon}</div>
              <div style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '17px', marginBottom: '8px' }}>{f.title}</div>
              <div style={{ fontFamily: 'DM Sans', color: '#6b7280', fontSize: '14px', lineHeight: 1.6 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section style={{
        textAlign: 'center', padding: '80px 24px 100px',
        borderTop: '1px solid #111827',
        position: 'relative', zIndex: 10,
      }}>
        <h2 style={{
          fontFamily: 'Syne', fontSize: 'clamp(32px, 5vw, 56px)',
          fontWeight: 800, letterSpacing: '-2px', marginBottom: '20px',
        }}>
          Your idea deserves<br />
          <span style={{ color: '#7c3aed' }}>to be tested.</span>
        </h2>
        <p style={{ fontFamily: 'DM Sans', color: '#6b7280', marginBottom: '36px', fontSize: '16px' }}>
          Free to use. No credit card required.
        </p>
        <button className="cta-btn" style={{ fontSize: '18px', padding: '18px 48px' }} onClick={onGetStarted}>
          Start for Free →
        </button>
      </section>
    </div>
  )
}
