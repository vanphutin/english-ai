import pool from '../../config/db.conf'
import { ResultSetHeader } from 'mysql2'

export const RelatedVocabulariesModel = {
  listRelated(vocabId: number, callback: (err: Error | null, rows?: any[]) => void) {
    const sql = `
      SELECT rv.*, v.word_en as related_word
      FROM related_vocabularies rv
      JOIN vocabularies v ON rv.related_vocabulary_id = v.id
      WHERE rv.base_vocabulary_id = ?
    `
    pool.query(sql, [vocabId], (err, rows) => {
      if (err) return callback(err)
      callback(null, rows as any[])
    })
  },

  addRelated(baseId: number, body: any, callback: (err: Error | null, result?: any) => void) {
    const { related_vocabulary_id, relation_type } = body
    pool.query(
      'INSERT INTO related_vocabularies(base_vocabulary_id, related_vocabulary_id, relation_type) VALUES(?,?,?)',
      [baseId, related_vocabulary_id, relation_type],
      (err, result: any) => {
        if (err) return callback(err)
        callback(null, { id: result.insertId, base_vocabulary_id: baseId, ...body })
      }
    )
  },

  removeRelated(id: number, callback: (err: Error | null) => void) {
    pool.query('DELETE FROM related_vocabularies WHERE id = ?', [id], (err) => {
      if (err) return callback(err)
      callback(null)
    })
  }
}
