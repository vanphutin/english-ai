import express from 'express'
import { getFolders, getFolder, postFolder, putFolder, deleteFolderController } from '../controllers/folders.controller'

const router = express.Router()

router.get('/', getFolders)
router.get('/:id', getFolder)
router.post('/', postFolder)
router.put('/:id', putFolder)
router.delete('/:id', deleteFolderController)

export default router
