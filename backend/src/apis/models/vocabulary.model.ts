import pool from '../../config/db.conf'
import { ResultSetHeader } from 'mysql2'
import { VocabularyInput, Vocabulary } from '../types/vocabulary.type'
import { Meaning } from '../types/meaning.type'

export const VocabularyModel = {
  addVocabulary(vocab: VocabularyInput, callback: (err: Error | null, result?: any) => void) {
    pool.getConnection((err, connection) => {
      if (err) return callback(err)

      connection.beginTransaction((err) => {
        if (err) {
          connection.release()
          return callback(err)
        }

        const vocabSql = `INSERT INTO vocabularies (word_en, level, synonyms, antonyms, pronunciation) VALUES (?, ?, ?, ?, ?)`
        connection.query(
          vocabSql,
          [vocab.word_en, vocab.level || 'A1', vocab.synonyms, vocab.antonyms, vocab.pronunciation],
          (err, vocabResult) => {
            if (err) {
              return connection.rollback(() => {
                connection.release()
                callback(err)
              })
            }

            const vocabularyId = (vocabResult as ResultSetHeader).insertId

            // Insert meanings if provided
            if (vocab.definition_en && vocab.definition_vi) {
              const meaningSql = `INSERT INTO meanings (vocabulary_id, definition_en, definition_vi, example_en, example_vi)
                               VALUES (?, ?, ?, ?, ?)`
              connection.query(
                meaningSql,
                [
                  vocabularyId,
                  vocab.definition_en,
                  vocab.definition_vi,
                  vocab.example_en || '',
                  vocab.example_vi || ''
                ],
                (err) => {
                  if (err) {
                    return connection.rollback(() => {
                      connection.release()
                      callback(err)
                    })
                  }

                  this.finalizeTransaction(connection, vocabularyId, vocab.lesson_id, callback)
                }
              )
            } else {
              this.finalizeTransaction(connection, vocabularyId, vocab.lesson_id, callback)
            }
          }
        )
      })
    })
  },

  finalizeTransaction(
    connection: any,
    vocabularyId: number,
    lessonId: number | undefined,
    callback: (err: Error | null, result?: { vocabularyId: number; linkResult?: any }) => void
  ) {
    if (lessonId) {
      const linkSql = `INSERT INTO lesson_vocabularies (lesson_id, vocabulary_id) VALUES (?, ?)`
      connection.query(linkSql, [lessonId, vocabularyId], (err: Error, linkResult: any) => {
        if (err) {
          return connection.rollback(() => {
            connection.release()
            callback(err)
          })
        }

        connection.commit((err: Error) => {
          if (err) {
            return connection.rollback(() => {
              connection.release()
              callback(err)
            })
          }
          connection.release()
          callback(null, { vocabularyId, linkResult })
        })
      })
    } else {
      connection.commit((err: Error) => {
        if (err) {
          return connection.rollback(() => {
            connection.release()
            callback(err)
          })
        }
        connection.release()
        callback(null, { vocabularyId })
      })
    }
  },

  getVocabulariesByLesson(lessonId: number, callback: (err: Error | null, rows?: Array<Vocabulary & Meaning>) => void) {
    const sql = `
      SELECT v.*, m.definition_en, m.definition_vi, m.example_en, m.example_vi
      FROM lesson_vocabularies lv
      JOIN vocabularies v ON lv.vocabulary_id = v.id
      LEFT JOIN meanings m ON v.id = m.vocabulary_id
      WHERE lv.lesson_id = ?
    `
    pool.query(sql, [lessonId], (err, rows) => {
      if (err) return callback(err)
      callback(null, rows as Array<Vocabulary & Meaning>)
    })
  },

  list(query: any, callback: (err: Error | null, rows?: any[]) => void) {
    let sql = 'SELECT * FROM vocabularies'
    const params: any[] = []
    if (query.level) {
      sql += ' WHERE level = ?'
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
    pool.query('SELECT * FROM vocabularies WHERE id = ?', [id], (err, rows: any) => {
      if (err) return callback(err)
      callback(null, rows[0] || null)
    })
  },

  update(id: number, body: any, callback: (err: Error | null, result?: any) => void) {
    const fields = Object.keys(body).map((k) => `${k} = ?`)
    const values = [...Object.values(body), id]

    pool.query(`UPDATE vocabularies SET ${fields.join(', ')} WHERE id = ?`, values, (err, result) => {
      if (err) return callback(err)
      this.findById(id, callback)
    })
  },

  delete(id: number, callback: (err: Error | null) => void) {
    pool.query('DELETE FROM vocabularies WHERE id = ?', [id], (err) => {
      if (err) return callback(err)
      callback(null)
    })
  }

  // getVocabularyByIds(ids: number[], callback: (err: Error | null, rows?: Vocabulary[]) => void) {
  //   if (!ids.length) return callback(null, [])

  //   const placeholders = ids.map(() => '?').join(',')
  //   pool.query(`SELECT * FROM vocabularies WHERE id IN (${placeholders})`, ids, (err, results) => {
  //     if (err) return callback(err)
  //     callback(null, results as Vocabulary[])
  //   })
  // }
}
