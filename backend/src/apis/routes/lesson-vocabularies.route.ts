import express from 'express'
import {
  getLessonVocabulary,
  postLessonVocabulary,
  deleteLessonVocabulary
} from '../controllers/lesson-vocabularies.controller'

const router = express.Router({ mergeParams: true })

router.get('/', getLessonVocabulary)
router.post('/', postLessonVocabulary)
router.delete('/:id', deleteLessonVocabulary)

export default router
