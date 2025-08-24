import { Request, Response } from 'express'
import {
  addVocabulary,
  getVocabulariesByLesson,
  listVocabularies,
  getVocabularyById,
  createVocabulary,
  updateVocabulary,
  deleteVocabulary
} from '../services/vocabularies.service'

export const postVocabulary = (req: Request, res: Response) => {
  console.log('request received', req.body)
  addVocabulary(req.body, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    res.status(201).json(result)
  })
}

export const getLessonVocabularies = (req: Request, res: Response) => {
  const lessonId = parseInt(req.params.lessonId)
  getVocabulariesByLesson(lessonId, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    res.json(rows)
  })
}

export const getVocabularies = (req: Request, res: Response) => {
  listVocabularies(req.query, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    res.json(rows)
  })
}

export const getVocabulary = (req: Request, res: Response) => {
  const id = parseInt(req.params.id)
  getVocabularyById(id, (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    if (!row) {
      return res.status(404).json({ error: 'Vocabulary not found' })
    }
    res.json(row)
  })
}

export const putVocabulary = (req: Request, res: Response) => {
  const id = parseInt(req.params.id)
  updateVocabulary(id, req.body, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    res.json(result)
  })
}

export const deleteVocabularyController = (req: Request, res: Response) => {
  const id = parseInt(req.params.id)
  deleteVocabulary(id, (err) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    res.status(204).send()
  })
}
