import axios from 'axios'

// Google Gemini API
// Resource: AI-generated car scorecard
// Root URL: https://generativelanguage.googleapis.com
// Path: /v1beta/models/gemini-2.0-flash:generateContent
// Method: POST
// Response: JSON
const GEMINI_ROOT = 'https://generativelanguage.googleapis.com'
const API_KEY = 'AIzaSyDzW1FCk3Qj-d8S3Yd1W3CwjmnAKiQXLrs'

/**
 * Ask Gemini to score a car across 5 categories using real data
 * fetched from NHTSA and Wikipedia as context.
 *
 * Returns an object:
 * {
 *   scores: [
 *     { category: string, score: number (1-10), reason: string },
 *     ...5 items
 *   ],
 *   verdict: 'BUY' | 'CONSIDER' | 'SKIP',
 *   verdictReason: string
 * }
 * Returns null on any error so the dashboard still renders without it.
 */
export async function getCarScorecard({ make, model, year, vehicleType, brandExtract }) {
  const context = brandExtract
    ? `Brand background: ${brandExtract.slice(0, 400)}`
    : ''

  const prompt = `Score the ${year} ${make} ${model} (${vehicleType}) as an automotive expert. ${context}

Reply with ONLY this JSON, no markdown, no extra text:
{"scores":[{"category":"Comfort","score":0,"reason":""},{"category":"Performance","score":0,"reason":""},{"category":"Value for Money","score":0,"reason":""},{"category":"Fuel Efficiency","score":0,"reason":""},{"category":"Technology","score":0,"reason":""}],"verdict":"BUY","verdictReason":""}

Fill each score (1-10 integer), reason (max 10 words), verdict (BUY/CONSIDER/SKIP), verdictReason (max 15 words).`

  try {
    const url = `${GEMINI_ROOT}/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`
    const { data } = await axios.post(
      url,
      {
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.7, maxOutputTokens: 2048 },
      },
      { timeout: 20000 }
    )

    const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? ''
    // Strip markdown code fences if Gemini wraps the JSON
    const cleaned = raw.replace(/```json|```/g, '').trim()
    const parsed = JSON.parse(cleaned)

    if (!Array.isArray(parsed.scores) || parsed.scores.length !== 5) return null
    return parsed
  } catch (err) {
    console.error('Gemini error:', err?.response?.status, err?.response?.data ?? err?.message)
    return null
  }
}
