# Candidate Experience Agent (CEA)

> AI-powered consultation quality measurement for the JSO platform — real-time satisfaction scoring, sentiment analysis, and HR performance insights.

Built by **Damewan Bareh** · JSO Phase-2 Assignment · Aariyatech Corp Private Limited

---

## Overview

The Candidate Experience Agent collects post-consultation feedback from job seekers, runs it through AI-powered sentiment analysis, and produces a **Candidate Satisfaction Score (CSS)** that HR managers can act on immediately.

**Key features:**

- **Candidate Feedback Form** — star ratings + open-ended feedback, analysed in real time
- **AI Sentiment Analysis** — powered by Groq (Llama 3.3 70B) for sentiment classification, theme extraction, and actionable recommendations
- **CSS Scoring Engine** — weighted formula combining survey ratings and AI sentiment
- **Escalation Alerts** — low scores automatically flag consultants for coaching
- **HR Dashboard** — consultant-level performance metrics, trends, and anonymised feedback history

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | **Next.js 14** (App Router) |
| AI Model | **Llama 3.3 70B** via Groq API |
| Styling | **Tailwind CSS** |
| Hosting | **Vercel** (free tier) |

---

## Getting Started

### 1. Install dependencies

```bash
cd cea-prototype
npm install
```

### 2. Set up your API key

Get a free API key from [console.groq.com](https://console.groq.com):

```bash
cp .env.local.example .env.local
```

Open `.env.local` and add your key:

```
GROQ_API_KEY=your_api_key_here
```

### 3. Run locally

```bash
npm run dev
```

Open **http://localhost:3000** in your browser.

---

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page with project overview |
| `/candidate` | Candidate feedback form with live AI analysis |
| `/hr-dashboard` | HR dashboard with consultant performance data |

---

## Deploying to Vercel

1. Push the project to GitHub
2. Go to [vercel.com](https://vercel.com) → Import the repo
3. Add the environment variable `GROQ_API_KEY` in project settings
4. Deploy

---

## CSS Score Formula

| Component | Weight | Source |
|-----------|--------|--------|
| Overall Satisfaction (1–5 stars) | 40% | Survey Q1 |
| Consultant Expertise (1–5 stars) | 20% | Survey Q2 |
| Session Relevance (1–5 stars) | 20% | Survey Q3 |
| AI Sentiment Score (0–100) | 15% | Groq analysis |
| Completion Bonus | 5% | Form submitted |

**Score thresholds:**

| Range | Label | Colour |
|-------|-------|--------|
| 75–100 | Excellent | Green |
| 50–74 | Satisfactory | Amber |
| 0–49 | Needs Improvement | Red — alert triggered |

---

## Privacy & Ethics

- Feedback is anonymised before AI processing — no PII is sent to the model
- All scores are intended as coaching tools, not punitive metrics
- Candidates can choose not to submit feedback

---

## Project Structure

```
src/
├── app/
│   ├── page.js              # Landing page
│   ├── layout.js            # Root layout
│   ├── globals.css           # Global styles
│   ├── candidate/
│   │   └── page.js          # Feedback form
│   ├── hr-dashboard/
│   │   └── page.js          # HR dashboard
│   └── api/
│       └── analyze/
│           └── route.js     # AI analysis endpoint
```

---

## Assignment Context

This prototype demonstrates the **Candidate Experience Agent** proposed in the JSO Phase-2 Agentic Assignment. It covers:

- **Part B** — Candidate Experience Agent design
- **Dashboard Focus** — HR Dashboard + User Dashboard
- **AI Provider** — Groq (Llama 3.3 70B Versatile)
- **Infrastructure** — Vercel (zero cost)
