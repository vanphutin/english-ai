import { UserModel } from '../models/user.model'
import { UserRoleQuery, PaginationQuery } from '../types'

export const listUsers = (
  query: UserRoleQuery & PaginationQuery,
  callback: (err: Error | null, rows?: any[]) => void
) => {
  UserModel.list(query, callback)
}

export const getUserById = (id: number, callback: (err: Error | null, row?: any) => void) => {
  UserModel.findById(id, callback)
}

export const createUser = (body: any, callback: (err: Error | null, result?: any) => void) => {
  UserModel.create(body, callback)
}

export const updateUser = (id: number, body: any, callback: (err: Error | null, result?: any) => void) => {
  UserModel.update(id, body, callback)
}

export const deleteUser = (id: number, callback: (err: Error | null) => void) => {
  UserModel.delete(id, callback)
}
