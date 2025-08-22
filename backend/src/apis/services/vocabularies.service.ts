import { VocabularyModel } from '../models/vocabulary.model'
import { VocabularyInput, VocabularyUpdateInput } from '../types/vocabulary.type'
import { PaginationQuery } from '../types/common.type'

export const addVocabulary = (vocab: VocabularyInput, callback: (err: Error | null, result?: any) => void) => {
  VocabularyModel.addVocabulary(vocab, callback)
}

export const getVocabulariesByLesson = (lessonId: number, callback: (err: Error | null, rows?: any) => void) => {
  VocabularyModel.getVocabulariesByLesson(lessonId, callback)
}

export const listVocabularies = (
  query: PaginationQuery & { level?: string },
  callback: (err: Error | null, rows?: any[]) => void
) => {
  VocabularyModel.list(query, callback)
}

export const getVocabularyById = (id: number, callback: (err: Error | null, row?: any) => void) => {
  VocabularyModel.findById(id, callback)
}

export const createVocabulary = (body: VocabularyInput, callback: (err: Error | null, result?: any) => void) => {
  VocabularyModel.addVocabulary(body, callback)
}

export const updateVocabulary = (
  id: number,
  body: VocabularyUpdateInput,
  callback: (err: Error | null, result?: any) => void
) => {
  VocabularyModel.update(id, body, callback)
}

export const deleteVocabulary = (id: number, callback: (err: Error | null) => void) => {
  VocabularyModel.delete(id, callback)
}
