'use client'
import { useState } from 'react'
import Link from 'next/link'

const questions = [
  { id: 'overall', label: 'Overall satisfaction with the consultation', weight: 0.4 },
  { id: 'expertise', label: "Consultant's expertise and knowledge", weight: 0.2 },
  { id: 'relevance', label: 'How relevant was the session to your goals?', weight: 0.2 },
]

export default function CandidatePage() {
  const [step, setStep] = useState('form') // form | loading | result
  const [ratings, setRatings] = useState({ overall: 0, expertise: 0, relevance: 0 })
  const [feedback, setFeedback] = useState('')
  const [consultantName, setConsultantName] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const allRated = Object.values(ratings).every(r => r > 0)

  async function handleSubmit() {
    if (!allRated || !feedback.trim() || !consultantName.trim()) {
      setError('Please fill all fields and rate all categories.')
      return
    }
    setError('')
    setStep('loading')

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ratings, feedback, consultantName })
      })
      const data = await res.json()
      if (data.error) throw new Error(data.error)
      setResult(data)
      setStep('result')
    } catch (e) {
      setError(e.message || 'Something went wrong. Please try again.')
      setStep('form')
    }
  }

  const scoreColor = (score) => {
    if (score >= 75) return 'var(--accent)'
    if (score >= 50) return 'var(--gold)'
    return 'var(--accent-2)'
  }

  const scoreLabel = (score) => {
    if (score >= 75) return 'Excellent'
    if (score >= 50) return 'Satisfactory'
    return 'Needs Improvement'
  }

  return (
    <main className="min-h-screen" style={{ background: 'var(--navy)' }}>
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4" style={{ borderBottom: '1px solid var(--border)' }}>
        <Link href="/" className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-muted)' }}>
          ← Back
        </Link>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '14px', color: 'var(--accent)' }}>Candidate Feedback</span>
        <div />
      </nav>

      <div className="max-w-xl mx-auto px-6 py-12">

        {step === 'form' && (
          <div>
            {/* Header */}
            <div className="mb-10 fade-up">
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800, marginBottom: '8px' }}>
                How was your session?
              </h1>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>
                Your feedback helps us improve consultation quality across the JSO platform.
              </p>
            </div>

            {/* Consultant name */}
            <div className="fade-up-1 mb-6">
              <label className="block text-sm font-medium mb-2" style={{ color: 'rgba(255,255,255,0.7)' }}>Consultant Name</label>
              <input
                type="text"
                className="w-full px-4 py-3"
                placeholder="e.g. Mr. Raj Kumar"
                value={consultantName}
                onChange={e => setConsultantName(e.target.value)}
              />
            </div>

            {/* Star ratings */}
            {questions.map((q, i) => (
              <div key={q.id} className={`card p-5 mb-4 fade-up-${i + 2}`}>
                <p className="text-sm mb-3" style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.5 }}>{q.label}</p>
                <div className="star-group" style={{ justifyContent: 'flex-end' }}>
                  {[5, 4, 3, 2, 1].map(star => (
                    <label key={star} onClick={() => setRatings(r => ({ ...r, [q.id]: star }))}>
                      {ratings[q.id] >= star ? '★' : '☆'}
                    </label>
                  ))}
                </div>
                {ratings[q.id] > 0 && (
                  <p className="text-xs mt-2 text-right" style={{ color: 'var(--text-muted)' }}>
                    {['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][ratings[q.id]]}
                  </p>
                )}
              </div>
            ))}

            {/* Open feedback */}
            <div className="fade-up-5 mb-6">
              <label className="block text-sm font-medium mb-2" style={{ color: 'rgba(255,255,255,0.7)' }}>
                Tell us more about your experience
              </label>
              <textarea
                className="w-full px-4 py-3"
                rows={4}
                placeholder="What went well? What could have been better? Was the session relevant to your goals?"
                value={feedback}
                onChange={e => setFeedback(e.target.value)}
                style={{ resize: 'none' }}
              />
              <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                {feedback.length} chars · Minimum 20 recommended
              </p>
            </div>

            {error && (
              <div className="mb-4 px-4 py-3 rounded-lg text-sm" style={{ background: 'rgba(255,107,107,0.1)', border: '1px solid rgba(255,107,107,0.3)', color: 'var(--accent-2)' }}>
                {error}
              </div>
            )}

            <button
              onClick={handleSubmit}
              disabled={!allRated || !feedback.trim() || !consultantName.trim()}
              className="w-full py-4 rounded-xl font-semibold text-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed shimmer-btn"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--navy)', fontSize: '15px' }}
            >
              Submit Feedback & Analyse →
            </button>

            <p className="text-center text-xs mt-4" style={{ color: 'var(--text-muted)' }}>
              Your feedback is anonymised before AI processing. No PII is shared.
            </p>
          </div>
        )}

        {step === 'loading' && (
          <div className="flex flex-col items-center justify-center py-32 gap-6">
            <div style={{ width: '60px', height: '60px', border: '3px solid var(--border)', borderTopColor: 'var(--accent)', borderRadius: '50%', animation: 'spin-slow 0.8s linear infinite' }} />
            <div className="text-center">
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, marginBottom: '8px' }}>Analysing your feedback</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Claude AI is processing sentiment and calculating your CSS score...</p>
            </div>
          </div>
        )}

        {step === 'result' && result && (
          <div>
            <div className="text-center mb-10 fade-up">
              <p className="text-sm mb-4" style={{ color: 'var(--text-muted)' }}>Candidate Satisfaction Score</p>

              {/* Score circle */}
              <div className="flex justify-center mb-4">
                <div style={{
                  width: '140px', height: '140px', borderRadius: '50%',
                  border: `4px solid ${scoreColor(result.css)}`,
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                  boxShadow: `0 0 40px ${scoreColor(result.css)}40`,
                  background: 'var(--surface)'
                }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '2.8rem', fontWeight: 800, color: scoreColor(result.css), lineHeight: 1 }}>
                    {result.css}
                  </span>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>/100</span>
                </div>
              </div>

              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, color: scoreColor(result.css) }}>
                {scoreLabel(result.css)}
              </h2>
            </div>

            {/* Alert banner if low score */}
            {result.css < 60 && (
              <div className="mb-6 px-4 py-4 rounded-xl fade-up-1" style={{ background: 'rgba(255,107,107,0.08)', border: '1px solid rgba(255,107,107,0.25)' }}>
                <div className="flex items-start gap-3">
                  <span style={{ fontSize: '20px' }}>🚨</span>
                  <div>
                    <p className="font-semibold text-sm mb-1" style={{ color: 'var(--accent-2)', fontFamily: 'var(--font-display)' }}>Low Score Alert Triggered</p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)', lineHeight: 1.5 }}>
                      Your HR manager has been automatically notified. A complimentary follow-up consultation will be arranged within 24 hours.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Sentiment */}
            <div className="card p-5 mb-4 fade-up-2">
              <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--text-muted)' }}>Sentiment Analysis</p>
              <div className="flex items-center gap-3 mb-3">
                <span className="px-3 py-1 rounded-full text-sm font-semibold" style={{
                  background: result.sentiment === 'Positive' ? 'rgba(0,198,174,0.15)' : result.sentiment === 'Negative' ? 'rgba(255,107,107,0.15)' : 'rgba(255,179,71,0.15)',
                  color: result.sentiment === 'Positive' ? 'var(--accent)' : result.sentiment === 'Negative' ? 'var(--accent-2)' : 'var(--gold)'
                }}>
                  {result.sentiment === 'Positive' ? '😊' : result.sentiment === 'Negative' ? '😞' : '😐'} {result.sentiment}
                </span>
                <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{result.confidence}% confidence</span>
              </div>
              <p className="text-sm" style={{ color: 'rgba(255,255,255,0.8)', lineHeight: 1.6 }}>{result.sentimentSummary}</p>
            </div>

            {/* Themes */}
            {result.themes && result.themes.length > 0 && (
              <div className="card p-5 mb-4 fade-up-3">
                <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--text-muted)' }}>Key Themes Identified</p>
                <div className="flex flex-wrap gap-2">
                  {result.themes.map((t, i) => (
                    <span key={i} className="px-3 py-1 rounded-lg text-xs" style={{ background: 'rgba(0,198,174,0.08)', border: '1px solid rgba(0,198,174,0.2)', color: 'var(--accent)' }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Score breakdown */}
            <div className="card p-5 mb-6 fade-up-4">
              <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--text-muted)' }}>Score Breakdown</p>
              {[
                { label: 'Overall Satisfaction', score: ratings.overall * 20, weight: '40%' },
                { label: 'Consultant Expertise', score: ratings.expertise * 20, weight: '20%' },
                { label: 'Session Relevance', score: ratings.relevance * 20, weight: '20%' },
                { label: 'Sentiment Score', score: result.sentimentScore, weight: '15%' },
                { label: 'Completion Bonus', score: 100, weight: '5%' },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-3 mb-3">
                  <div className="flex-1">
                    <div className="flex justify-between text-xs mb-1" style={{ color: 'var(--text-muted)' }}>
                      <span>{item.label}</span>
                      <span style={{ color: '#fff' }}>{item.score}/100 <span style={{ opacity: 0.5 }}>({item.weight})</span></span>
                    </div>
                    <div className="h-1.5 rounded-full" style={{ background: 'var(--border)' }}>
                      <div className="h-full rounded-full transition-all" style={{ width: `${item.score}%`, background: scoreColor(item.score) }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* AI recommendation */}
            {result.recommendation && (
              <div className="card p-5 mb-6 fade-up-5" style={{ borderColor: 'rgba(0,198,174,0.2)' }}>
                <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: 'var(--accent)' }}>AI Recommendation</p>
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.8)', lineHeight: 1.6 }}>{result.recommendation}</p>
              </div>
            )}

            <div className="flex gap-3">
              <button onClick={() => { setStep('form'); setResult(null); setRatings({ overall: 0, expertise: 0, relevance: 0 }); setFeedback(''); setConsultantName('') }}
                className="flex-1 py-3 rounded-xl text-sm font-semibold" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
                Submit Another
              </button>
              <Link href="/hr-dashboard" className="flex-1 py-3 rounded-xl text-sm font-semibold text-center shimmer-btn" style={{ color: 'var(--navy)' }}>
                View HR Dashboard →
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
