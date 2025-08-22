import express from 'express'
import { getLessons, getLesson, postLesson, putLesson, deleteLessonController } from '../controllers/lesson.controller'

const router = express.Router({ mergeParams: true })

router.get('/', getLessons)
router.get('/:id', getLesson)
router.post('/', postLesson)
router.put('/:id', putLesson)
router.delete('/:id', deleteLessonController)

export default router
