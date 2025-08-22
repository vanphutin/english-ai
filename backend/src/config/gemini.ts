/**
 * AI Adapter: Gemini + Mistral fallback
 */
import { GoogleGenerativeAI } from '@google/generative-ai'
import { Mistral } from '@mistralai/mistralai'
import dotenv from 'dotenv'

const envFile = process.env.NODE_ENV === 'production' ? '.env.production' : '.env.development'
dotenv.config({ path: envFile })

// === Gemini setup ===
const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY
let genAI: GoogleGenerativeAI | null = null
if (GOOGLE_API_KEY) {
  genAI = new GoogleGenerativeAI(GOOGLE_API_KEY)
}

// === Mistral setup ===
const MISTRAL_API_KEY = process.env.MISTRAL_API_KEY
let mistral: Mistral | null = null
if (MISTRAL_API_KEY) {
  mistral = new Mistral({ apiKey: process.env.MISTRAL_API_KEY })
}
/**
 * Simple non-streaming call
 */

export const callAI = async (prompt: string): Promise<string> => {
  try {
    if (!genAI) throw new Error('Gemini not configured')
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash-latest' })
    const result = await model.generateContent(prompt)
    return result.response.text()
  } catch (err: any) {
    console.error('Gemini error:', err)

    if (mistral && (err.status === 429 || err.status === 403)) {
      console.warn('Gemini quota exceeded → fallback to Mistral')
      const res = await mistral.chat.complete({
        model: 'mistral-small-latest',
        messages: [{ role: 'user', content: prompt }]
      })
      return res.choices[0]?.message?.content || ''
    }

    throw new Error('AI service failed')
  }
}

/**
 * Streaming call (returns AsyncIterable<string>)
 */
export const callAIStream = async (prompt: string): Promise<AsyncIterable<string>> => {
  try {
    if (!genAI) throw new Error('Gemini not configured')
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash-latest' })
    const streamingResp = await model.generateContentStream(prompt)

    async function* generator(): AsyncIterable<string> {
      for await (const chunk of streamingResp.stream) {
        yield String(chunk.text())
      }
    }
    return generator()
  } catch (err: any) {
    console.error('Gemini streaming error:', err)

    if (mistral && (err.status === 429 || err.status === 403)) {
      console.warn('Gemini quota exceeded (stream) → fallback to Mistral non-stream')
      const res = await mistral.chat.complete({
        model: 'mistral-small-latest',
        messages: [{ role: 'user', content: prompt }]
      })

      async function* generator() {
        yield res.choices[0].message.content || ''
      }
      return generator()
    }

    throw new Error('AI stream service failed')
  }
}

// Aliases (nếu muốn tương thích với code cũ)
export const callGemini = callAI
export const callGeminiStream = callAIStream
export const callMistral = callAI
export const callMistralStream = callAIStream
