import pool from '../../config/db.conf'
import { ResultSetHeader } from 'mysql2'

export const FolderModel = {
  list(query: any, callback: (err: Error | null, rows?: any[]) => void) {
    let sql = 'SELECT id,user_id,name,description,is_public,created_at,updated_at FROM folders'
    const params: any[] = []
    const where: string[] = []
    if (query.user_id) {
      where.push('user_id = ?')
      params.push(query.user_id)
    }
    if (query.is_public !== undefined) {
      where.push('is_public = ?')
      params.push(query.is_public === 'true')
    }
    if (where.length) sql += ' WHERE ' + where.join(' AND ')
    sql += ' LIMIT ? OFFSET ?'
    params.push(Number(query.limit) || 10, Number(query.offset) || 0)

    pool.query(sql, params, (err, rows) => {
      if (err) return callback(err)
      callback(null, rows as any[])
    })
  },

  findById(id: number, callback: (err: Error | null, row?: any) => void) {
    pool.query(
      'SELECT id,user_id,name,description,is_public,created_at,updated_at FROM folders WHERE id = ?',
      [id],
      (err, rows: any) => {
        if (err) return callback(err)
        callback(null, rows[0] || null)
      }
    )
  },

  create(body: any, callback: (err: Error | null, result?: any) => void) {
    const { user_id, name, description, is_public = false } = body
    pool.query(
      'INSERT INTO folders(user_id,name,description,is_public) VALUES(?,?,?,?)',
      [user_id, name, description, is_public],
      (err, result: any) => {
        if (err) return callback(err)
        callback(null, { id: result.insertId, user_id, name, description, is_public })
      }
    )
  },

  update(id: number, body: any, callback: (err: Error | null, result?: any) => void) {
    const { name, description, is_public } = body
    const fields: string[] = []
    const values: any[] = []
    if (name) {
      fields.push('name = ?')
      values.push(name)
    }
    if (description !== undefined) {
      fields.push('description = ?')
      values.push(description)
    }
    if (is_public !== undefined) {
      fields.push('is_public = ?')
      values.push(is_public)
    }
    values.push(id)

    pool.query(`UPDATE folders SET ${fields.join(', ')} WHERE id = ?`, values, (err, result) => {
      if (err) return callback(err)
      this.findById(id, callback)
    })
  },

  delete(id: number, callback: (err: Error | null) => void) {
    pool.query('DELETE FROM folders WHERE id = ?', [id], (err) => {
      if (err) return callback(err)
      callback(null)
    })
  }
}
