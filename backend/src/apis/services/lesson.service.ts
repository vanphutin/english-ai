import { LessonModel } from '../models/lesson.model'
import { LessonFilterQuery, PaginationQuery } from '../types'

export const listLessons = (
  folderId: number,
  query: LessonFilterQuery & PaginationQuery,
  callback: (err: Error | null, rows?: any[]) => void
) => {
  LessonModel.list(folderId, query, callback)
}

export const getLessonById = (id: number, callback: (err: Error | null, row?: any) => void) => {
  LessonModel.findById(id, callback)
}

export const createLesson = (folderId: number, body: any, callback: (err: Error | null, result?: any) => void) => {
  LessonModel.create(folderId, body, callback)
}

export const updateLesson = (id: number, body: any, callback: (err: Error | null, result?: any) => void) => {
  LessonModel.update(id, body, callback)
}

export const deleteLesson = (id: number, callback: (err: Error | null) => void) => {
  LessonModel.delete(id, callback)
}
