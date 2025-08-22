export type LessonLevel = 'beginner' | 'medium' | 'advanced'

export interface Lesson {
  id: number
  folder_id: number
  title: string
  text: string
  level: LessonLevel
  created_at: Date
  updated_at: Date
}

export interface CreateLessonInput {
  folder_id: number
  title: string
  text: string
  level?: LessonLevel
}

export interface UpdateLessonInput {
  title?: string
  text?: string
  level?: LessonLevel
}

export interface LessonFilterQuery {
  level?: LessonLevel
}
