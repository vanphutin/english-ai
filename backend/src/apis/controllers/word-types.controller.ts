import { Request, Response } from 'express'
import {
  listWordTypes,
  getWordTypeById,
  createWordType,
  updateWordType,
  deleteWordType
} from '../services/word-types.service'

export const getWordTypes = (req: Request, res: Response) => {
  listWordTypes((err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    res.json(rows)
  })
}

export const getWordType = (req: Request, res: Response) => {
  const id = parseInt(req.params.id)
  getWordTypeById(id, (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    if (!row) {
      return res.status(404).json({ error: 'Word type not found' })
    }
    res.json(row)
  })
}

export const postWordType = (req: Request, res: Response) => {
  createWordType(req.body, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    res.status(201).json(result)
  })
}

export const putWordType = (req: Request, res: Response) => {
  const id = parseInt(req.params.id)
  updateWordType(id, req.body, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    res.json(result)
  })
}

export const deleteWordTypeController = (req: Request, res: Response) => {
  const id = parseInt(req.params.id)
  deleteWordType(id, (err) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    res.status(204).send()
  })
}
