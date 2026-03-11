import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col" style={{ background: 'var(--navy)' }}>

      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-5" style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'var(--accent)' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '14px', color: 'var(--navy)' }}>J</span>
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '16px' }}>JSO Platform</span>
        </div>
        <div className="flex items-center gap-2" style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
          <span className="px-2 py-1 rounded-full" style={{ background: 'rgba(0,198,174,0.1)', color: 'var(--accent)', fontSize: '11px', fontWeight: 600 }}>CEA v1.0</span>
          <span>Phase-2 Prototype</span>
        </div>
      </nav>

      {/* Hero */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center">

        {/* Glow blob */}
        <div style={{
          position: 'absolute', width: '600px', height: '600px',
          background: 'radial-gradient(circle, rgba(0,198,174,0.08) 0%, transparent 70%)',
          borderRadius: '50%', pointerEvents: 'none'
        }} />

        <div className="fade-up-1 mb-4">
          <span className="px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase" style={{ background: 'rgba(0,198,174,0.1)', color: 'var(--accent)', border: '1px solid rgba(0,198,174,0.2)' }}>
            Agentic JSO — Phase 2
          </span>
        </div>

        <h1 className="fade-up-2 mb-6" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontWeight: 800, lineHeight: 1.05, maxWidth: '800px' }}>
          Candidate Experience
          <span style={{ color: 'var(--accent)', display: 'block' }}>Agent</span>
        </h1>

        <p className="fade-up-3 mb-12" style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '500px', lineHeight: 1.7 }}>
          AI-powered consultation quality measurement for the JSO platform. Real-time satisfaction scoring, sentiment analysis, and HR performance insights.
        </p>

        {/* Two entry points */}
        <div className="fade-up-4 flex flex-col sm:flex-row gap-4">
          <Link href="/candidate" className="group flex items-center gap-3 px-7 py-4 rounded-xl font-semibold transition-all" style={{ fontFamily: 'var(--font-display)', background: 'var(--accent)', color: 'var(--navy)', fontSize: '15px' }}>
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            I'm a Candidate
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>

          <Link href="/hr-dashboard" className="group flex items-center gap-3 px-7 py-4 rounded-xl font-semibold transition-all" style={{ fontFamily: 'var(--font-display)', background: 'var(--surface)', color: '#fff', fontSize: '15px', border: '1px solid var(--border)' }}>
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
            HR Dashboard
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>

        {/* Feature chips */}
        <div className="fade-up-5 flex flex-wrap gap-3 mt-16 justify-center" style={{ maxWidth: '600px' }}>
          {['Claude AI Sentiment Analysis', 'Live CSS Scoring', 'Escalation Alerts', 'Consultant Reports', 'Zero Cost Infrastructure'].map(f => (
            <span key={f} className="px-3 py-1.5 rounded-lg text-xs" style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}>
              {f}
            </span>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="text-center py-6" style={{ borderTop: '1px solid var(--border)', color: 'var(--text-muted)', fontSize: '12px' }}>
        Built by <strong style={{ color: '#fff' }}>Damewan Bareh</strong> · JSO Phase-2 Assignment · Aariyatech Corp Private Limited
      </div>
    </main>
  )
}
