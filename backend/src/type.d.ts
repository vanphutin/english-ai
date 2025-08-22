import 'express'

declare global {
  namespace Express {
    interface UserPayload {
      id: number
      role: string
      // bạn có thể thêm email, name,... nếu cần
    }

    interface Request {
      user?: UserPayload
      folder_id?: number
      vocabulary_id?: number
    }
  }
}
