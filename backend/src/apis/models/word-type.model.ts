import pool from '../../config/db.conf'
import { ResultSetHeader } from 'mysql2'

export const WordTypeModel = {
  list(callback: (err: Error | null, rows?: any[]) => void) {
    pool.query('SELECT * FROM word_types', (err, rows) => {
      if (err) return callback(err)
      callback(null, rows as any[])
    })
  },

  findById(id: number, callback: (err: Error | null, row?: any) => void) {
    pool.query('SELECT * FROM word_types WHERE id = ?', [id], (err, rows: any) => {
      if (err) return callback(err)
      callback(null, rows[0] || null)
    })
  },

  create(body: any, callback: (err: Error | null, result?: any) => void) {
    pool.query('INSERT INTO word_types(name) VALUES(?)', [body.name], (err, result: any) => {
      if (err) return callback(err)
      this.findById(result.insertId, callback)
    })
  },

  update(id: number, body: any, callback: (err: Error | null, result?: any) => void) {
    const fields = Object.keys(body).map((k) => `${k} = ?`)
    const values = [...Object.values(body), id]

    pool.query(`UPDATE word_types SET ${fields.join(', ')} WHERE id = ?`, values, (err, result) => {
      if (err) return callback(err)
      this.findById(id, callback)
    })
  },

  delete(id: number, callback: (err: Error | null) => void) {
    pool.query('DELETE FROM word_types WHERE id = ?', [id], (err) => {
      if (err) return callback(err)
      callback(null)
    })
  }
}
