import pool from '../../config/db.conf'
import { ResultSetHeader } from 'mysql2'

export const UserModel = {
  list(query: any, callback: (err: Error | null, rows?: any[]) => void) {
    let sql = 'SELECT id,name,email,role,created_at,updated_at FROM users'
    const params: any[] = []
    if (query.role) {
      sql += ' WHERE role = ?'
      params.push(query.role)
    }
    sql += ' LIMIT ? OFFSET ?'
    params.push(Number(query.limit) || 10, Number(query.offset) || 0)

    pool.query(sql, params, (err, rows) => {
      if (err) return callback(err)
      callback(null, rows as any[])
    })
  },

  findById(id: number, callback: (err: Error | null, row?: any) => void) {
    pool.query('SELECT id,name,email,role,created_at,updated_at FROM users WHERE id = ?', [id], (err, rows: any) => {
      if (err) return callback(err)
      callback(null, rows[0] || null)
    })
  },

  create(body: any, callback: (err: Error | null, result?: any) => void) {
    const { name, email, password, role = 'student' } = body
    pool.query(
      'INSERT INTO users(name,email,password,role) VALUES(?,?,?,?)',
      [name, email, password, role],
      (err, result: any) => {
        if (err) return callback(err)
        callback(null, { id: result.insertId, name, email, role, created_at: new Date() })
      }
    )
  },

  update(id: number, body: any, callback: (err: Error | null, result?: any) => void) {
    const { name, email, password, role } = body
    const fields: string[] = []
    const values: any[] = []
    if (name) {
      fields.push('name = ?')
      values.push(name)
    }
    if (email) {
      fields.push('email = ?')
      values.push(email)
    }
    if (password) {
      fields.push('password = ?')
      values.push(password)
    }
    if (role) {
      fields.push('role = ?')
      values.push(role)
    }
    values.push(id)

    pool.query(`UPDATE users SET ${fields.join(', ')} WHERE id = ?`, values, (err, result) => {
      if (err) return callback(err)
      this.findById(id, callback)
    })
  },

  delete(id: number, callback: (err: Error | null) => void) {
    pool.query('DELETE FROM users WHERE id = ?', [id], (err) => {
      if (err) return callback(err)
      callback(null)
    })
  }
}
