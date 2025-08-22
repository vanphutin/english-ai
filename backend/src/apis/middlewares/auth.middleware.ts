import { Request, Response, NextFunction } from 'express'
import { errorResponse } from '../utils/response'
import pool from '~/config/db.conf'

export const permit = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    // Giả sử req.user được gán bởi JWT middleware trước đó
    if (!req.user) return res.status(401).json(errorResponse('Unauthorized'))
    if (!roles.includes(req.user.role)) return res.status(403).json(errorResponse('Forbidden'))
    next()
  }
}

export const ownerOrAdmin = (table: string, idField = 'id') => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const id = Number(req.params[idField])
    const userId = req.user!.id
    const role = req.user!.role

    if (role === 'admin') return next()

    const [rows]: any = await pool.query(`SELECT user_id FROM ${table} WHERE id = ?`, [id])
    if (!rows.length) return res.status(404).json(errorResponse('Not found'))
    if (rows[0].user_id !== userId) return res.status(403).json(errorResponse('Forbidden'))
    next()
  }
}
