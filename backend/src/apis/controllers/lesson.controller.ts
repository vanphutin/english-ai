import { Request, Response } from 'express'
import { listLessons, getLessonById, createLesson, updateLesson, deleteLesson } from '../services/lesson.service'

export const getLessons = (req: Request, res: Response) => {
  const folderId = parseInt(req.params.folderId)
  listLessons(folderId, req.query, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    res.json(rows)
  })
}

export const getLesson = (req: Request, res: Response) => {
  const id = parseInt(req.params.id)
  getLessonById(id, (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    if (!row) {
      return res.status(404).json({ error: 'Lesson not found' })
    }
    res.json(row)
  })
}

export const postLesson = (req: Request, res: Response) => {
  const folderId = parseInt(req.params.folderId)
  createLesson(folderId, req.body, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    res.status(201).json(result)
  })
}

export const putLesson = (req: Request, res: Response) => {
  const id = parseInt(req.params.id)
  updateLesson(id, req.body, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    res.json(result)
  })
}

export const deleteLessonController = (req: Request, res: Response) => {
  const id = parseInt(req.params.id)
  deleteLesson(id, (err) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    res.status(204).send()
  })
}
