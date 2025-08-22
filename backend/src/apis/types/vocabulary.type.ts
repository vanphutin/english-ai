export type VocabularyLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'

export interface Vocabulary {
  id: number
  word_en: string
  level: VocabularyLevel
  synonyms?: string
  antonyms?: string
  pronunciation?: string
  created_at: Date
  updated_at: Date
}

// Sử dụng Partial và thêm các thuộc tính mới
export interface VocabularyInput
  extends Partial<Pick<Vocabulary, 'word_en' | 'level' | 'synonyms' | 'antonyms' | 'pronunciation'>> {
  pos?: string
  definition_en?: string
  definition_vi?: string
  example_en?: string
  example_vi?: string
  lesson_id?: number
}
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface VocabularyUpdateInput extends Partial<VocabularyInput> {}
