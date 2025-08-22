import { FolderModel } from '../models/folder.model'
import { FolderFilterQuery, PaginationQuery } from '../types'

export const listFolders = (
  query: FolderFilterQuery & PaginationQuery,
  callback: (err: Error | null, rows?: any[]) => void
) => {
  FolderModel.list(query, callback)
}

export const getFolderById = (id: number, callback: (err: Error | null, row?: any) => void) => {
  FolderModel.findById(id, callback)
}

export const createFolder = (body: any, callback: (err: Error | null, result?: any) => void) => {
  FolderModel.create(body, callback)
}

export const updateFolder = (id: number, body: any, callback: (err: Error | null, result?: any) => void) => {
  FolderModel.update(id, body, callback)
}

export const deleteFolder = (id: number, callback: (err: Error | null) => void) => {
  FolderModel.delete(id, callback)
}
