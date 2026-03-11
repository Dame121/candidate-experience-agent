import Groq from 'groq-sdk'

const client = new Groq({ apiKey: process.env.GROQ_API_KEY })

export async function POST(request) {
  try {
    const { ratings, feedback, consultantName } = await request.json()

    if (!ratings || !feedback) {
      return Response.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const prompt = `You are a candidate experience analysis engine for JSO, a career intelligence platform.

Analyse the following post-consultation feedback from a job seeker.

CONSULTATION DETAILS:
- Consultant: ${consultantName || 'Unknown'}
- Overall Satisfaction Rating: ${ratings.overall}/5
- Consultant Expertise Rating: ${ratings.expertise}/5  
- Session Relevance Rating: ${ratings.relevance}/5
- Open Feedback: "${feedback}"

Your task:
1. Classify the overall sentiment as exactly one of: Positive, Neutral, or Negative
2. Assign a confidence score (0-100) for your sentiment classification
3. Write a 1-2 sentence sentiment summary explaining the key emotional tone
4. Extract 2-4 key themes from the feedback (e.g. "Communication", "Role mismatch", "Helpful advice", "Lack of personalisation")
5. Calculate a sentiment score (0-100) where: Positive = 70-95, Neutral = 40-65, Negative = 5-35. Adjust within the range based on intensity.
6. Write a short actionable recommendation (1-2 sentences) for the HR manager or platform based on this feedback.

Respond ONLY with valid JSON in exactly this format, no other text:
{
  "sentiment": "Positive|Neutral|Negative",
  "confidence": <number 0-100>,
  "sentimentSummary": "<string>",
  "themes": ["<theme1>", "<theme2>", "<theme3>"],
  "sentimentScore": <number 0-100>,
  "recommendation": "<string>"
}`

    const message = await client.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      max_tokens: 600,
      temperature: 0.3,
      response_format: { type: 'json_object' },
      messages: [{ role: 'user', content: prompt }]
    })

    const raw = message.choices[0].message.content.trim()
    const parsed = JSON.parse(raw)

    // Calculate CSS score
    const ratingScore = (
      (ratings.overall / 5) * 100 * 0.4 +
      (ratings.expertise / 5) * 100 * 0.2 +
      (ratings.relevance / 5) * 100 * 0.2
    )
    const sentimentContrib = parsed.sentimentScore * 0.15
    const completionBonus = 5
    const css = Math.round(ratingScore + sentimentContrib + completionBonus)

    return Response.json({
      css: Math.min(100, Math.max(0, css)),
      sentiment: parsed.sentiment,
      confidence: parsed.confidence,
      sentimentSummary: parsed.sentimentSummary,
      themes: parsed.themes,
      sentimentScore: parsed.sentimentScore,
      recommendation: parsed.recommendation,
      consultantName,
      timestamp: new Date().toISOString(),
    })

  } catch (error) {
    console.error('CEA API error:', error)
    return Response.json(
      { error: error.message || 'Analysis failed. Check your API key.' },
      { status: 500 }
    )
  }
}
