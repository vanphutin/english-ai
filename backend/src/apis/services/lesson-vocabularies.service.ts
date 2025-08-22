import { LessonVocabulariesModel } from '../models/lesson-vocabularies.model'

export const listByLesson = (lessonId: number, callback: (err: Error | null, rows?: any[]) => void) => {
  LessonVocabulariesModel.listByLesson(lessonId, callback)
}

export const addToLesson = (
  lessonId: number,
  vocabularyId: number,
  callback: (err: Error | null, result?: any) => void
) => {
  LessonVocabulariesModel.addToLesson(lessonId, vocabularyId, callback)
}

export const removeFromLesson = (id: number, callback: (err: Error | null) => void) => {
  LessonVocabulariesModel.removeFromLesson(id, callback)
}
