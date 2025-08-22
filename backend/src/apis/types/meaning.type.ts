export interface Meaning {
  id: number
  vocabulary_id: number
  definition_en: string
  definition_vi: string
  example_en?: string
  example_vi?: string
}

export interface CreateMeaningInput {
  definition_en: string
  definition_vi: string
  example_en?: string
  example_vi?: string
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface UpdateMeaningInput extends Partial<CreateMeaningInput> {}
