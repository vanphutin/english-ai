import apiJson from "../../utils/apiJson";
import type { Vocabulary, VocabularyLevel } from "../types/vocabulary";

export interface GetVocabulariesParams {
  level?: VocabularyLevel;
  limit?: number;
  offset?: number;
}

export const getVocabularies = async (
  params: GetVocabulariesParams = {}
): Promise<Vocabulary[]> => {
  const response = await apiJson.get("/vocabularies", { params });
  return response.data;
};

export const getVocabulariesByLesson = async (
  lessonId: number
): Promise<Vocabulary[]> => {
  const response = await apiJson.get(`/vocabularies/lesson/${lessonId}`);
  return response.data;
};

export const getVocabulary = async (id: number): Promise<Vocabulary> => {
  const response = await apiJson.get(`/vocabularies/${id}`);
  return response.data;
};

export const createVocabulary = async (
  data: Omit<Vocabulary, "id" | "created_at" | "updated_at"> & {
    pos: string;
    definition_en: string;
    definition_vi: string;
    example_en: string;
    example_vi: string;
    lesson_id?: number;
  }
): Promise<{ vocabularyId: number; linkResult: { insertId: number } }> => {
  const response = await apiJson.post("/vocabularies", data);
  return response.data;
};

export const updateVocabulary = async (
  id: number,
  data: Partial<Vocabulary>
): Promise<Vocabulary> => {
  const response = await apiJson.put(`/vocabularies/${id}`, data);
  return response.data;
};

export const deleteVocabulary = async (id: number): Promise<void> => {
  await apiJson.delete(`/vocabularies/${id}`);
};
