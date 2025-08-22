export type VocabularyLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export interface Vocabulary {
  id: number;
  word_en: string;
  level: VocabularyLevel;
  synonyms: string | null;
  antonyms: string | null;
  pronunciation: string | null;
  created_at: string;
  updated_at: string;
}
