import pool from '../../config/db.conf'
import { ResultSetHeader } from 'mysql2'

export const MeaningsModel = {
  list(vocabularyId: number, callback: (err: Error | null, rows?: any[]) => void) {
    pool.query('SELECT * FROM meanings WHERE vocabulary_id = ?', [vocabularyId], (err, rows) => {
      if (err) return callback(err)
      callback(null, rows as any[])
    })
  },

  create(vocabularyId: number, body: any, callback: (err: Error | null, result?: any) => void) {
    const { definition_en, definition_vi, example_en, example_vi } = body
    pool.query(
      'INSERT INTO meanings(vocabulary_id, definition_en, definition_vi, example_en, example_vi) VALUES(?,?,?,?,?)',
      [vocabularyId, definition_en, definition_vi, example_en, example_vi],
      (err, result: any) => {
        if (err) return callback(err)
        callback(null, { id: result.insertId, vocabulary_id: vocabularyId, ...body })
      }
    )
  },

  update(id: number, body: any, callback: (err: Error | null, result?: any) => void) {
    const fields = Object.keys(body).map((k) => `${k} = ?`)
    const values = [...Object.values(body), id]

    pool.query(`UPDATE meanings SET ${fields.join(', ')} WHERE id = ?`, values, (err, result) => {
      if (err) return callback(err)

      // Get the vocabulary_id to return updated list
      pool.query('SELECT vocabulary_id FROM meanings WHERE id = ?', [id], (err, rows: any) => {
        if (err) return callback(err)
        this.list(rows[0].vocabulary_id, callback)
      })
    })
  },

  delete(id: number, callback: (err: Error | null) => void) {
    pool.query('DELETE FROM meanings WHERE id = ?', [id], (err) => {
      if (err) return callback(err)
      callback(null)
    })
  }
}
