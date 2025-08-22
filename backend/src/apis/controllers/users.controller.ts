import { Request, Response } from 'express'
import { listUsers, getUserById, createUser, updateUser, deleteUser } from '../services/users.service'

export const getUsers = (req: Request, res: Response) => {
  listUsers(req.query, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    res.json(rows)
  })
}

export const getUser = (req: Request, res: Response) => {
  const id = parseInt(req.params.id)
  getUserById(id, (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    if (!row) {
      return res.status(404).json({ error: 'User not found' })
    }
    res.json(row)
  })
}

export const postUser = (req: Request, res: Response) => {
  createUser(req.body, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    res.status(201).json(result)
  })
}

export const putUser = (req: Request, res: Response) => {
  const id = parseInt(req.params.id)
  updateUser(id, req.body, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    res.json(result)
  })
}

export const deleteUserController = (req: Request, res: Response) => {
  const id = parseInt(req.params.id)
  deleteUser(id, (err) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    res.status(204).send()
  })
}
