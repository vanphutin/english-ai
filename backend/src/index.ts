import dotenv from 'dotenv'
import routes from './apis/routes/index.router'
import morgan from 'morgan'

//Chặn IPv6 trong Undici
import dns from 'dns'
dns.setDefaultResultOrder('ipv4first')

const envFile = process.env.NODE_ENV === 'production' ? '.env.production' : '.env.development'
dotenv.config({ path: envFile })

import express, { Application, Request, Response, NextFunction } from 'express'
import cors from 'cors'
import database from './config/db.conf'
import { corsStreamMiddleware, streamMiddleware } from './apis/middlewares/stream.middleware'

const PORT: number = Number(process.env.PORT) || 5000
const app: Application = express()

// Middleware requestLogger
// Cấu hình CORS
const whitelist: string[] = ['http://localhost:3000', 'http://localhost:5173']

const corsOptions = {
  origin: (origin: string | undefined, callback: (err: Error | null, allow?: boolean) => void) => {
    console.log(`CORS request from: ${origin}`) // Debug origin

    if (!origin || whitelist.includes(origin)) {
      callback(null, true)
    } else {
      callback(new Error(`Not allowed by CORS: ${origin}`), false)
    }
  },
  credentials: true,
  optionsSuccessStatus: 200
}

// Apply CORS globally
app.use(cors(corsOptions))

// Middleware xử lý JSON và URL-encoded data
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

// Morgan logging with custom format
app.use(morgan('dev'))

// Enhanced CORS and middleware for streaming endpoints (using regex pattern)
app.use(/^\/api\/v1\/ai\/.*\/stream$/, corsStreamMiddleware)
app.use(/^\/api\/v1\/ai\/.*\/stream$/, streamMiddleware)

// Enhanced morgan for streaming endpoints
app.use(
  /^\/api\/v1\/ai\/.*\/stream$/,
  morgan('combined', {
    immediate: true,
    stream: {
      write: (message: string) => {
        console.log(`[STREAM] ${message.trim()}`)
      }
    }
  })
)

// Global error handler
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error('Global error handler:', err)

  // Handle streaming errors differently
  if (req.path.includes('/stream')) {
    if (!res.headersSent) {
      res.writeHead(200, {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        Connection: 'keep-alive',
        'Access-Control-Allow-Origin': '*'
      })

      res.write(
        `data: ${JSON.stringify({
          type: 'error',
          message: err.message || 'Internal server error',
          timestamp: Date.now()
        })}\n\n`
      )
    }
    res.end()
  } else {
    res.status(500).json({
      success: false,
      message: err.message || 'Internal server error',
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    })
  }
})

// Apply routes
routes(app)

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV,
    port: PORT
  })
})

// Test streaming endpoint
app.get('/test-stream', (req: Request, res: Response) => {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    Connection: 'keep-alive',
    'Access-Control-Allow-Origin': '*'
  })

  let counter = 0
  const interval = setInterval(() => {
    counter++
    res.write(
      `data: ${JSON.stringify({
        type: 'chunk',
        data: { message: `Test message ${counter}`, timestamp: Date.now() }
      })}\n\n`
    )

    if (counter >= 5) {
      res.write(
        `data: ${JSON.stringify({
          type: 'end',
          message: 'Stream test completed'
        })}\n\n`
      )
      clearInterval(interval)
      res.end()
    }
  }, 1000)

  req.on('close', () => {
    clearInterval(interval)
    console.log('Test stream client disconnected')
  })
})

// Kiểm tra server
app.get('/', (req: Request, res: Response) => {
  res.json({
    message: 'AI Language Learning API Server',
    status: 'running',
    timestamp: new Date().toISOString(),
    version: '2.0.0-streaming',
    features: [
      'Real-time AI content generation',
      'Streaming translation evaluation',
      'Progressive vocabulary generation',
      'Server-Sent Events (SSE)',
      'Enhanced error handling'
    ],
    endpoints: {
      health: '/health',
      testStream: '/test-stream',
      api: '/api/v1'
    }
  })
})

// Handle 404
app.use(/.*/, (req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint not found',
    path: req.originalUrl,
    method: req.method,
    timestamp: new Date().toISOString()
  })
})

// Graceful shutdown handling
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully')
  process.exit(0)
})

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down gracefully')
  process.exit(0)
})

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason)
})

process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error)
  process.exit(1)
})

// Kết nối Database & khởi động server
database.getConnection((error, connection) => {
  if (error) {
    console.error('❌ Lỗi kết nối database:', error.message)
    process.exit(1)
  }

  console.log(`✅ Kết nối MySQL thành công! Host: ${connection.config.host}, Port: ${connection.config.port}`)
  connection.release()

  app.listen(PORT, () => {
    console.log(`🚀 Server đang chạy trên port ${PORT} | Environment: ${process.env.NODE_ENV}`)
    console.log(`📊 Health check: http://localhost:${PORT}/health`)
    console.log(`🔄 Test streaming: http://localhost:${PORT}/test-stream`)
    console.log(`🌐 API Base URL: http://localhost:${PORT}/api/v1`)
    console.log('\n🎯 Available streaming endpoints:')
    console.log('   - POST /api/v1/ai/generate-content/stream')
    console.log('   - POST /api/v1/ai/evaluate-translation/stream')
    console.log('   - POST /api/v1/ai/vocab/auto/stream')
    console.log('\n📝 Legacy (non-streaming) endpoints still available')
  })
})
