'use client'
import { useState } from 'react'
import Link from 'next/link'

const mockConsultants = [
  {
    id: 1, name: 'Priya Sharma', role: 'Senior Career Coach', avatar: 'PS',
    css: 84, trend: +6, sessions: 23, alerts: 0,
    themes: ['Helpful Advice', 'Good Communication', 'Role Matching'],
    recentFeedback: [
      { css: 88, sentiment: 'Positive', comment: 'Very helpful session, understood my goals perfectly.', date: '2 hrs ago' },
      { css: 79, sentiment: 'Positive', comment: 'Good overall but could improve on follow-up actions.', date: '1 day ago' },
      { css: 84, sentiment: 'Positive', comment: 'Excellent knowledge of the tech sector.', date: '2 days ago' },
    ]
  },
  {
    id: 2, name: 'Raj Kumar', role: 'HR Consultant', avatar: 'RK',
    css: 41, trend: -15, sessions: 18, alerts: 3,
    themes: ['Role Mismatch', 'Lack of Personalisation', 'Communication'],
    recentFeedback: [
      { css: 28, sentiment: 'Negative', comment: 'Did not understand my background in data science. Recommended irrelevant roles.', date: '3 hrs ago' },
      { css: 35, sentiment: 'Negative', comment: 'Session felt generic. No personalised advice given.', date: '1 day ago' },
      { css: 61, sentiment: 'Neutral', comment: 'Decent session but could be more targeted.', date: '3 days ago' },
    ]
  },
  {
    id: 3, name: 'Meena Iyer', role: 'Career Strategist', avatar: 'MI',
    css: 72, trend: +3, sessions: 31, alerts: 1,
    themes: ['Industry Knowledge', 'Timeliness', 'Action Plans'],
    recentFeedback: [
      { css: 76, sentiment: 'Positive', comment: 'Great industry insights. Really helped clarify my direction.', date: '5 hrs ago' },
      { css: 68, sentiment: 'Neutral', comment: 'Good but the session ran a bit short.', date: '2 days ago' },
      { css: 71, sentiment: 'Positive', comment: 'Solid session with clear action items provided.', date: '3 days ago' },
    ]
  }
]

const platformStats = {
  avgCSS: 67,
  totalSessions: 72,
  totalAlerts: 4,
  responseRate: 89,
}

export default function HRDashboard() {
  const [selected, setSelected] = useState(null)
  const consultant = selected !== null ? mockConsultants[selected] : null

  const scoreColor = (s) => s >= 75 ? 'var(--accent)' : s >= 50 ? 'var(--gold)' : 'var(--accent-2)'
  const trendColor = (t) => t > 0 ? 'var(--accent)' : 'var(--accent-2)'

  return (
    <main className="min-h-screen" style={{ background: 'var(--navy)' }}>
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4" style={{ borderBottom: '1px solid var(--border)' }}>
        <Link href="/" className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-muted)' }}>← Back</Link>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '14px' }}>HR Consultant Dashboard</span>
        <span className="text-xs px-2 py-1 rounded-full" style={{ background: 'rgba(0,198,174,0.1)', color: 'var(--accent)' }}>Live Demo</span>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-10">

        {/* Platform Stats */}
        <div className="mb-8 fade-up">
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 800, marginBottom: '4px' }}>
            Experience Health Overview
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '24px' }}>
            Platform-wide CSS metrics · Updated nightly · March 2026
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Platform Avg CSS', value: platformStats.avgCSS, suffix: '/100', color: scoreColor(platformStats.avgCSS) },
              { label: 'Total Sessions', value: platformStats.totalSessions, suffix: ' this month', color: 'var(--accent)' },
              { label: 'Active Alerts', value: platformStats.totalAlerts, suffix: ' escalations', color: 'var(--accent-2)' },
              { label: 'Response Rate', value: platformStats.responseRate, suffix: '%', color: 'var(--gold)' },
            ].map((stat, i) => (
              <div key={i} className="card p-4">
                <p className="text-xs mb-2" style={{ color: 'var(--text-muted)' }}>{stat.label}</p>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800, color: stat.color, lineHeight: 1 }}>
                  {stat.value}<span style={{ fontSize: '0.9rem', fontWeight: 400, color: 'var(--text-muted)' }}>{stat.suffix}</span>
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-5 gap-6">
          {/* Consultant list */}
          <div className="md:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--text-muted)' }}>Consultants</p>
            <div className="flex flex-col gap-3">
              {mockConsultants.map((c, i) => (
                <button
                  key={c.id}
                  onClick={() => setSelected(i)}
                  className="card card-hover p-4 text-left w-full transition-all"
                  style={{ borderColor: selected === i ? 'rgba(0,198,174,0.4)' : 'var(--border)' }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'var(--surface-2)', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '13px' }}>
                      {c.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-semibold text-sm truncate" style={{ fontFamily: 'var(--font-display)' }}>{c.name}</p>
                        {c.alerts > 0 && (
                          <span className="px-2 py-0.5 rounded-full text-xs flex-shrink-0" style={{ background: 'rgba(255,107,107,0.15)', color: 'var(--accent-2)' }}>
                            {c.alerts} alert{c.alerts > 1 ? 's' : ''}
                          </span>
                        )}
                      </div>
                      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{c.role}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-3 pt-3" style={{ borderTop: '1px solid var(--border)' }}>
                    <div>
                      <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 800, color: scoreColor(c.css) }}>{c.css}</span>
                      <span className="text-xs ml-1" style={{ color: 'var(--text-muted)' }}>CSS</span>
                    </div>
                    <span className="text-sm font-semibold" style={{ color: trendColor(c.trend) }}>
                      {c.trend > 0 ? '↑' : '↓'} {Math.abs(c.trend)} pts
                    </span>
                  </div>

                  {/* Mini bar */}
                  <div className="mt-2 h-1 rounded-full" style={{ background: 'var(--border)' }}>
                    <div className="h-full rounded-full" style={{ width: `${c.css}%`, background: scoreColor(c.css), transition: 'width 0.5s ease' }} />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Consultant detail */}
          <div className="md:col-span-3">
            {!consultant ? (
              <div className="card h-full flex items-center justify-center p-12 text-center" style={{ minHeight: '400px' }}>
                <div>
                  <div className="text-4xl mb-4">👆</div>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, marginBottom: '8px' }}>Select a consultant</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Click any consultant to view their detailed experience report</p>
                </div>
              </div>
            ) : (
              <div className="fade-up">
                {/* Header */}
                <div className="card p-5 mb-4">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: `${scoreColor(consultant.css)}20`, fontFamily: 'var(--font-display)', fontWeight: 700, color: scoreColor(consultant.css) }}>
                        {consultant.avatar}
                      </div>
                      <div>
                        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700 }}>{consultant.name}</h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>{consultant.role} · {consultant.sessions} sessions this month</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', fontWeight: 800, color: scoreColor(consultant.css), lineHeight: 1 }}>{consultant.css}</p>
                      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>CSS Score</p>
                    </div>
                  </div>

                  {consultant.alerts > 0 && (
                    <div className="px-4 py-3 rounded-lg mb-3" style={{ background: 'rgba(255,107,107,0.08)', border: '1px solid rgba(255,107,107,0.2)' }}>
                      <p className="text-xs font-semibold" style={{ color: 'var(--accent-2)', fontFamily: 'var(--font-display)' }}>
                        🚨 {consultant.alerts} low-score alert{consultant.alerts > 1 ? 's' : ''} in the last 30 days — coaching recommended
                      </p>
                    </div>
                  )}

                  <div>
                    <p className="text-xs mb-2" style={{ color: 'var(--text-muted)' }}>Recurring Themes</p>
                    <div className="flex flex-wrap gap-2">
                      {consultant.themes.map((t, i) => (
                        <span key={i} className="px-2 py-1 rounded-md text-xs" style={{ background: 'rgba(0,198,174,0.08)', border: '1px solid rgba(0,198,174,0.15)', color: 'var(--accent)' }}>{t}</span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Recent feedback */}
                <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--text-muted)' }}>Recent Feedback (Anonymised)</p>
                <div className="flex flex-col gap-3">
                  {consultant.recentFeedback.map((fb, i) => (
                    <div key={i} className="card p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="px-2 py-0.5 rounded-full text-xs font-semibold" style={{
                          background: fb.sentiment === 'Positive' ? 'rgba(0,198,174,0.1)' : fb.sentiment === 'Negative' ? 'rgba(255,107,107,0.1)' : 'rgba(255,179,71,0.1)',
                          color: fb.sentiment === 'Positive' ? 'var(--accent)' : fb.sentiment === 'Negative' ? 'var(--accent-2)' : 'var(--gold)'
                        }}>
                          {fb.sentiment}
                        </span>
                        <div className="flex items-center gap-3">
                          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: scoreColor(fb.css), fontSize: '14px' }}>{fb.css}/100</span>
                          <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{fb.date}</span>
                        </div>
                      </div>
                      <p className="text-sm" style={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.5, fontStyle: 'italic' }}>"{fb.comment}"</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-10 text-center fade-up">
          <Link href="/candidate" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold shimmer-btn" style={{ color: 'var(--navy)', fontFamily: 'var(--font-display)' }}>
            Test Live Feedback Submission →
          </Link>
          <p className="mt-3 text-xs" style={{ color: 'var(--text-muted)' }}>Submit real feedback and see a live Claude AI analysis</p>
        </div>
      </div>
    </main>
  )
}
