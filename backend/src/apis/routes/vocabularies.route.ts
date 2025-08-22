import express from 'express'
import {
  getVocabularies,
  getVocabulary,
  postVocabulary,
  putVocabulary,
  deleteVocabularyController,
  getLessonVocabularies
} from '../controllers/vocabularies.controller'

const router = express.Router({ mergeParams: true })

// Routes for lesson vocabularies
router.get('/lesson/:lessonId', getLessonVocabularies)

// Routes for general vocabularies
router.get('/', getVocabularies)
router.get('/:id', getVocabulary)
router.post('/', postVocabulary)
router.put('/:id', putVocabulary)
router.delete('/:id', deleteVocabularyController)

export default router
