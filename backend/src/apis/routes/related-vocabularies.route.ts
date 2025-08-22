import express from 'express'
import {
  getRelatedVocabularies,
  postRelatedVocabulary,
  deleteRelatedVocabulary
} from '../controllers/related-vocabularies.controller'

const router = express.Router({ mergeParams: true })

router.get('/', getRelatedVocabularies)
router.post('/', postRelatedVocabulary)
router.delete('/:id', deleteRelatedVocabulary)

export default router
