import axios from 'axios'
import dotenv from 'dotenv'
import { Readable } from 'stream'

const envFile = process.env.NODE_ENV === 'production' ? '.env.production' : '.env.development'
dotenv.config({ path: envFile })

const OLLAMA_URL = process.env.OLLAMA_URL

export interface StreamResponse {
  response: string
  done: boolean
  model: string
  created_at: string
  context?: number[]
}

export const callMistral = async (prompt: string): Promise<string> => {
  try {
    const response = await axios.post(`${OLLAMA_URL}/api/generate`, {
      model: 'mistral',
      prompt,
      stream: false
    })
    return response.data.response
  } catch (error) {
    console.error('Error calling Ollama:', error)
    throw new Error('AI service failed')
  }
}

export const callMistralStream = async (prompt: string): Promise<Readable> => {
  try {
    const response = await axios.post(
      `${OLLAMA_URL}/api/generate`,
      {
        model: 'mistral',
        prompt,
        stream: true
      },
      {
        responseType: 'stream',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json'
        }
      }
    )

    return response.data as Readable
  } catch (error) {
    console.error('Error calling Ollama stream:', error)
    throw new Error('AI stream service failed')
  }
}
