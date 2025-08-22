import express from 'express'
import {
  getWordTypes,
  getWordType,
  postWordType,
  putWordType,
  deleteWordTypeController
} from '../controllers/word-types.controller'

const router = express.Router()

router.get('/', getWordTypes)
router.get('/:id', getWordType)
router.post('/', postWordType)
router.put('/:id', putWordType)
router.delete('/:id', deleteWordTypeController)

export default router
