/**
 * Gemini-only adapter.
 * Drop-in replacement for ollama.ts
 */
import { GoogleGenerativeAI } from '@google/generative-ai'
import dotenv from 'dotenv'

const envFile = process.env.NODE_ENV === 'production' ? '.env.production' : '.env.development'
dotenv.config({ path: envFile })

const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY
if (!GOOGLE_API_KEY) throw new Error('GOOGLE_API_KEY is required')

const genAI = new GoogleGenerativeAI(GOOGLE_API_KEY)

/**
 * Simple non-streaming call
 */
export const callMistral = async (prompt: string): Promise<string> => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash-latest' })
    const result = await model.generateContent(prompt)
    return result.response.text()
  } catch (err) {
    console.error('Gemini error:', err)
    throw new Error('AI service failed')
  }
}

/**
 * Streaming call (returns AsyncIterable<string>)
 */
// export const callMistralStream = async (prompt: string): Promise<AsyncIterable<string>> => {
//   try {
//     const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash-latest' })
//     const streamingResp = await model.generateContentStream(prompt)

//     async function* generator() {
//       for await (const chunk of streamingResp.stream) {
//         const text = chunk.text()
//         if (text) yield text
//       }
//     }
//     return generator()
//   } catch (err) {
//     console.error('Gemini streaming error:', err)
//     throw new Error('AI stream service failed')
//   }
// }

export const callMistralStream = async (prompt: string): Promise<AsyncIterable<string>> => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash-latest' })
    const streamingResp = await model.generateContentStream(prompt)

    async function* generator() {
      for await (const chunk of streamingResp.stream) {
        const text = chunk.text()
        if (text) yield text
      }
    }
    return generator()
  } catch (err: any) {
    console.error('Gemini streaming error:', err)

    // Nếu quota exceeded thì fallback sang non-stream
    if (err.status === 429) {
      console.warn('Quota exceeded, fallback to non-stream response')
      const text = await callMistral(prompt)
      async function* generator() {
        yield text
      }
      return generator()
    }

    throw new Error('AI stream service failed')
  }
}

/**
 * Extra helpers (optional)
 */
export const callGemini = callMistral
export const callGeminiStream = callMistralStream
