export interface StreamChunk<T = unknown> {
  type: 'start' | 'chunk' | 'end' | 'error' | 'parsed'
  data?: T
  message?: string
  timestamp?: number
}
export interface AIStreamResponse {
  response: string
  done: boolean
  model?: string
  created_at?: string
  context?: number[]
}

export interface StreamEventData {
  id: string
  event: string
  data: string
  retry?: number
}
