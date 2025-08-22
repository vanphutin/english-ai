import { Request, Response } from 'express'
import { listRelated, addRelated, removeRelated } from '../services/related-vocabularies.service'

export const getRelatedVocabularies = (req: Request, res: Response) => {
  const vocabId = parseInt(req.params.vocabId)
  listRelated(vocabId, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    res.json(rows)
  })
}

export const postRelatedVocabulary = (req: Request, res: Response) => {
  const baseId = parseInt(req.params.baseId)
  addRelated(baseId, req.body, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    res.status(201).json(result)
  })
}

export const deleteRelatedVocabulary = (req: Request, res: Response) => {
  const id = parseInt(req.params.id)
  removeRelated(id, (err) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    res.status(204).send()
  })
}
