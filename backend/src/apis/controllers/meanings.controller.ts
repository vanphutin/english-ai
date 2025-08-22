import { Request, Response } from 'express'
import { listMeanings, createMeaning, updateMeaning, deleteMeaning } from '../services/meanings.service'
import { errorResponse } from '../utils/response'

export const getMeanings = (req: Request, res: Response) => {
  const vocabularyId = parseInt(req.params.vocabularyId)
  listMeanings(vocabularyId, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    res.json(rows)
  })
}

export const postMeaning = (req: Request, res: Response) => {
  const vocabularyId = parseInt(req.params.vocabularyId)
  createMeaning(vocabularyId, req.body, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    res.status(201).json(result)
  })
}

export const putMeaning = (req: Request, res: Response) => {
  const id = parseInt(req.params.id)
  updateMeaning(id, req.body, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    res.json(result)
  })
}

export const deleteMeaningController = (req: Request, res: Response) => {
  const id = parseInt(req.params.id)
  deleteMeaning(id, (err) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    res.status(204).send()
  })
}
