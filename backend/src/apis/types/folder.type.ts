export interface Folder {
  id: number
  user_id: number
  name: string
  description?: string
  is_public: boolean
  created_at: Date
  updated_at: Date
}

export interface CreateFolderInput {
  user_id: number
  name: string
  description?: string
  is_public?: boolean
}

export interface UpdateFolderInput {
  name?: string
  description?: string
  is_public?: boolean
}

export interface FolderFilterQuery {
  user_id?: string
  is_public?: string // "true" | "false"
}
