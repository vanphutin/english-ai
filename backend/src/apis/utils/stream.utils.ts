import { Response } from 'express'
import { Readable } from 'stream'
import { StreamChunk, StreamEventData, AIStreamResponse } from '../types/stream.type'

export class StreamUtils {
  static setupSSEHeaders(res: Response): void {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Cache-Control',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS'
    })
  }

  static sendSSEMessage(res: Response, data: StreamEventData): void {
    if (data.id) {
      res.write(`id: ${data.id}\n`)
    }
    res.write(`event: ${data.event}\n`)
    res.write(`data: ${JSON.stringify(data.data)}\n\n`)
  }

  static sendStreamChunk(res: Response, chunk: StreamChunk, eventId?: string): void {
    this.sendSSEMessage(res, {
      id: eventId || Date.now().toString(),
      event: chunk.type,
      data: JSON.stringify({
        ...chunk,
        timestamp: chunk.timestamp || Date.now()
      })
    })
  }

  static async processOllamaStream(
    stream: AsyncIterable<string>,
    res: Response,
    onComplete?: (fullResponse: string) => void
  ): Promise<void> {
    this.sendStreamChunk(res, { type: 'start', message: 'Stream started' })

    let fullResponse = ''

    try {
      for await (const chunk of stream) {
        fullResponse += chunk
        this.sendStreamChunk(res, {
          type: 'chunk',
          data: { content: chunk, fullContent: fullResponse, done: false }
        })
      }

      this.sendStreamChunk(res, {
        type: 'end',
        data: { fullContent: fullResponse },
        message: 'Stream completed'
      })

      if (onComplete) onComplete(fullResponse)
    } catch (err) {
      console.error('Gemini stream error:', err)
      this.sendStreamChunk(res, {
        type: 'error',
        message: err instanceof Error ? err.message : 'Stream failed'
      })
    } finally {
      res.end()
    }
  }
}
