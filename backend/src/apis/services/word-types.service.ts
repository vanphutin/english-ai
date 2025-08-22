import { WordTypeModel } from '../models/word-type.model'
import { CreateWordTypeInput } from '../types/word-type.type'

export const listWordTypes = (callback: (err: Error | null, rows?: any[]) => void) => {
  WordTypeModel.list(callback)
}

export const getWordTypeById = (id: number, callback: (err: Error | null, row?: any) => void) => {
  WordTypeModel.findById(id, callback)
}

export const createWordType = (body: CreateWordTypeInput, callback: (err: Error | null, result?: any) => void) => {
  WordTypeModel.create(body, callback)
}

export const updateWordType = (
  id: number,
  body: Partial<CreateWordTypeInput>,
  callback: (err: Error | null, result?: any) => void
) => {
  WordTypeModel.update(id, body, callback)
}

export const deleteWordType = (id: number, callback: (err: Error | null) => void) => {
  WordTypeModel.delete(id, callback)
}
