import pool from '../../config/db.conf'

export const LessonVocabulariesModel = {
  listByLesson(lessonId: number, callback: (err: Error | null, rows?: any[]) => void) {
    const sql = `
      SELECT lv.*, v.word_en
      FROM lesson_vocabularies lv
      JOIN vocabularies v ON lv.vocabulary_id = v.id
      WHERE lv.lesson_id = ?
    `
    pool.query(sql, [lessonId], (err, rows) => {
      if (err) return callback(err)
      callback(null, rows as any[])
    })
  },

  addToLesson(lessonId: number, vocabularyId: number, callback: (err: Error | null, result?: any) => void) {
    pool.query(
      'INSERT INTO lesson_vocabularies(lesson_id, vocabulary_id) VALUES(?,?)',
      [lessonId, vocabularyId],
      (err, result: any) => {
        if (err) return callback(err)
        callback(null, { id: result.insertId, lesson_id: lessonId, vocabulary_id: vocabularyId })
      }
    )
  },

  removeFromLesson(id: number, callback: (err: Error | null) => void) {
    pool.query('DELETE FROM lesson_vocabularies WHERE id = ?', [id], (err) => {
      if (err) return callback(err)
      callback(null)
    })
  }
}
