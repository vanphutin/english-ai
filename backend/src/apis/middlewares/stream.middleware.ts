import { Request, Response, NextFunction } from 'express'

export const streamMiddleware = (req: Request, res: Response, next: NextFunction) => {
  // Set timeout for streaming requests
  req.setTimeout(300000) // 5 minutes
  res.setTimeout(300000)

  // Handle client disconnect
  req.on('close', () => {
    console.log('Client disconnected from stream')
  })

  req.on('error', (error) => {
    console.error('Stream request error:', error)
  })

  next()
}

export const corsStreamMiddleware = (req: Request, res: Response, next: NextFunction) => {
  res.header('Access-Control-Allow-Origin', '*')
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.header(
    'Access-Control-Allow-Headers',
    'Origin, X-Requested-With, Content-Type, Accept, Authorization, Cache-Control'
  )

  if (req.method === 'OPTIONS') {
    res.sendStatus(200)
    return
  }

  next()
}
