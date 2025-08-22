export interface PaginationQuery {
  limit?: string
  offset?: string
}

export interface UserRoleQuery {
  role?: 'student' | 'teacher' | 'admin'
}

export interface FolderFilterQuery {
  user_id?: string
  is_public?: string
}

export interface VocabFilterQuery {
  level?: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'
  search?: string
}

export interface LessonFilterQuery {
  level?: 'beginner' | 'medium' | 'advanced'
}

export interface RelationQuery {
  relation_type?: 'derivation' | 'synonym' | 'antonym' | 'other'
}
