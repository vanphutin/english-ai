import { Application, Router } from 'express'
import aiRouter from './ai.routes'

import folderRoutes from './folders.route'
import lessonRoutes from './lesson.routes'
import userRoutes from './users.route'
import vocabularyRoutes from './vocabularies.route'
import wordTypeRoutes from './word-types.route'
import lessonVocabularyRoutes from './lesson-vocabularies.route'
import meaningRoutes from './meanings.route'
import relatedVocabularyRoutes from './related-vocabularies.route'

export default (app: Application) => {
  const router = Router()

  // router.use('/users', userRoutes)
  // router.use('/folders', folderRoutes)
  // router.use('/lessons', lessonRoutes)
  // router.use('/word-types', wordTypeRoutes)
  // router.use('/vocabularies', vocabRoutes)

  // Main routes
  router.use('/ai', aiRouter)
  router.use('/folders', folderRoutes)
  router.use('/users', userRoutes)
  router.use('/word-types', wordTypeRoutes)
  router.use('/vocabularies', vocabularyRoutes)

  // Nested routes
  router.use('/folders/:folderId/lessons', lessonRoutes)
  router.use('/lessons/:lessonId/vocabularies', lessonVocabularyRoutes)
  router.use('/vocabularies/:vocabularyId/meanings', meaningRoutes)
  router.use('/vocabularies/:vocabId/related', relatedVocabularyRoutes)

  app.use('/api/v1', router)
}
