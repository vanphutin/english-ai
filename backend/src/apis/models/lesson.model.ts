import pool from '../../config/db.conf'

export const LessonModel = {
  list(folderId: number, query: any, callback: (err: Error | null, rows?: any[]) => void) {
    let sql = 'SELECT id,folder_id,title,text,level,created_at,updated_at FROM lessons WHERE folder_id = ?'
    const params: any[] = [folderId]
    if (query.level) {
      sql += ' AND level = ?'
      params.push(query.level)
    }
    sql += ' LIMIT ? OFFSET ?'
    params.push(Number(query.limit) || 10, Number(query.offset) || 0)

    pool.query(sql, params, (err, rows) => {
      if (err) return callback(err)
      callback(null, rows as any[])
    })
  },

  findById(id: number, callback: (err: Error | null, row?: any) => void) {
    pool.query(
      'SELECT id,folder_id,title,text,level,created_at,updated_at FROM lessons WHERE id = ?',
      [id],
      (err, rows: any) => {
        if (err) return callback(err)
        callback(null, rows[0] || null)
      }
    )
  },

  create(folderId: number, body: any, callback: (err: Error | null, result?: any) => void) {
    const { title, text, level = 'beginner' } = body
    pool.query(
      'INSERT INTO lessons(folder_id,title,text,level) VALUES(?,?,?,?)',
      [folderId, title, text, level],
      (err, result: any) => {
        if (err) return callback(err)
        callback(null, { id: result.insertId, folder_id: folderId, title, text, level })
      }
    )
  },

  update(id: number, body: any, callback: (err: Error | null, result?: any) => void) {
    const { title, text, level } = body
    const fields: string[] = []
    const values: any[] = []
    if (title) {
      fields.push('title = ?')
      values.push(title)
    }
    if (text) {
      fields.push('text = ?')
      values.push(text)
    }
    if (level) {
      fields.push('level = ?')
      values.push(level)
    }
    values.push(id)

    pool.query(`UPDATE lessons SET ${fields.join(', ')} WHERE id = ?`, values, (err, result) => {
      if (err) return callback(err)
      this.findById(id, callback)
    })
  },

  delete(id: number, callback: (err: Error | null) => void) {
    pool.query('DELETE FROM lessons WHERE id = ?', [id], (err) => {
      if (err) return callback(err)
      callback(null)
    })
  }
}
