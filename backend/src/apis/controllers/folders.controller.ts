import { Request, Response } from 'express'
import { createFolder, deleteFolder, getFolderById, listFolders, updateFolder } from '../services/folders.service'

export const getFolders = (req: Request, res: Response) => {
  listFolders(req.query, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    res.json(rows)
  })
}

export const getFolder = (req: Request, res: Response) => {
  const id = parseInt(req.params.id)
  getFolderById(id, (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    if (!row) {
      return res.status(404).json({ error: 'Folder not found' })
    }
    res.json(row)
  })
}

export const postFolder = (req: Request, res: Response) => {
  createFolder(req.body, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    res.status(201).json(result)
  })
}

export const putFolder = (req: Request, res: Response) => {
  const id = parseInt(req.params.id)
  updateFolder(id, req.body, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    res.json(result)
  })
}

export const deleteFolderController = (req: Request, res: Response) => {
  const id = parseInt(req.params.id)
  deleteFolder(id, (err) => {
    if (err) {
      return res.status(500).json({ error: err.message })
    }
    res.status(204).send()
  })
}
