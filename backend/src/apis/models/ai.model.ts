import pool from '../../config/db.conf'
import { Vocabulary } from '../types/vocabulary.type'

export const getVocabularyByIds = (ids: number[]): Promise<Vocabulary[]> => {
  return new Promise((resolve, reject) => {
    if (!ids.length) return resolve([])

    const placeholders = ids.map(() => '?').join(',')
    pool.query(`SELECT * FROM vocabularies WHERE id IN (${placeholders})`, ids, (err, results) => {
      if (err) return reject(err)
      resolve(results as Vocabulary[])
    })
  })
}
