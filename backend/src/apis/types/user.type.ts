export interface User {
  id: number
  name: string
  email: string
  password: string
  created_at: Date
}
export type UserRole = 'student' | 'teacher' | 'admin'

export interface User {
  id: number
  name: string
  email: string
  role: UserRole
  created_at: Date
  updated_at: Date
}

export interface CreateUserInput {
  name: string
  email: string
  password: string
  role?: UserRole
}

export interface UpdateUserInput {
  name?: string
  email?: string
  password?: string
  role?: UserRole
}

export interface UserRoleQuery {
  role?: UserRole
}
