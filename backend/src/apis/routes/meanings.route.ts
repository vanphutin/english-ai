import express from 'express'
import { getMeanings, postMeaning, putMeaning, deleteMeaningController } from '../controllers/meanings.controller'

const router = express.Router({ mergeParams: true })

router.get('/', getMeanings)
router.post('/', postMeaning)
router.put('/:id', putMeaning)
router.delete('/:id', deleteMeaningController)

export default router
