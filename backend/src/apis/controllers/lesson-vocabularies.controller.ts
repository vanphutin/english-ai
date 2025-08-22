import { Request, Response } from 'express'
import { listByLesson, addToLesson, removeFromLesson } from '../services/lesson-vocabularies.service'

export const getLessonVocabulary = (req: Request, res: Response) => {
  const lessonId = parseInt(req.params.lessonId)
  listByLesson(lessonId, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    res.json(rows)
  })
}

export const postLessonVocabulary = (req: Request, res: Response) => {
  const lessonId = parseInt(req.params.lessonId)
  const vocabularyId = parseInt(req.body.vocabulary_id)
  addToLesson(lessonId, vocabularyId, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    res.status(201).json(result)
  })
}

export const deleteLessonVocabulary = (req: Request, res: Response) => {
  const id = parseInt(req.params.id)
  removeFromLesson(id, (err) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    res.status(204).send()
  })
}
