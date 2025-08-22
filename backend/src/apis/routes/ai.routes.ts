import { Router } from 'express'
import {
  generateVocab,
  generateVocabStream,
  handleEvaluateTranslation,
  handleEvaluateTranslationStream,
  handleGenerateContent,
  handleGenerateContentStream
} from '../controllers/ai.controller'

const router = Router()

// Legacy endpoints (non-streaming)
router.post('/generate-content', handleGenerateContent)
router.post('/evaluate-translation', handleEvaluateTranslation)
router.post('/vocab/auto', generateVocab)

// New streaming endpoints
router.post('/generate-content/stream', handleGenerateContentStream)
router.post('/evaluate-translation/stream', handleEvaluateTranslationStream)
router.post('/vocab/auto/stream', generateVocabStream)

export default router
