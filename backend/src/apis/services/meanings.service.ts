import { MeaningsModel } from '../models/meanings.model'
import { CreateMeaningInput, UpdateMeaningInput } from '../types/meaning.type'

export const listMeanings = (vocabularyId: number, callback: (err: Error | null, rows?: any[]) => void) => {
  MeaningsModel.list(vocabularyId, callback)
}

export const createMeaning = (
  vocabularyId: number,
  body: CreateMeaningInput,
  callback: (err: Error | null, result?: any) => void
) => {
  MeaningsModel.create(vocabularyId, body, callback)
}

export const updateMeaning = (
  id: number,
  body: UpdateMeaningInput,
  callback: (err: Error | null, result?: any) => void
) => {
  MeaningsModel.update(id, body, callback)
}

export const deleteMeaning = (id: number, callback: (err: Error | null) => void) => {
  MeaningsModel.delete(id, callback)
}
