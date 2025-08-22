import { RelatedVocabulariesModel } from '../models/related-vocabularies.model'
import { CreateRelatedVocabularyInput } from '../types/related-vocabulary.type'

export const listRelated = (vocabId: number, callback: (err: Error | null, rows?: any[]) => void) => {
  RelatedVocabulariesModel.listRelated(vocabId, callback)
}

export const addRelated = (
  baseId: number,
  body: CreateRelatedVocabularyInput,
  callback: (err: Error | null, result?: any) => void
) => {
  RelatedVocabulariesModel.addRelated(baseId, body, callback)
}

export const removeRelated = (id: number, callback: (err: Error | null) => void) => {
  RelatedVocabulariesModel.removeRelated(id, callback)
}
