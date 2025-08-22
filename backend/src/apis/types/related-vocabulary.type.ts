export type RelationType = 'derivation' | 'synonym' | 'antonym' | 'other'

export interface RelatedVocabulary {
  id: number
  base_vocabulary_id: number
  related_vocabulary_id: number
  relation_type: RelationType
}

export interface CreateRelatedVocabularyInput {
  related_vocabulary_id: number
  relation_type: RelationType
}
