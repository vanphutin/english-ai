export interface PaginationQuery {
  limit?: string | number
  offset?: string | number
}

export interface BaseResponse<T> {
  success: boolean
  data: T
  message?: string
}
