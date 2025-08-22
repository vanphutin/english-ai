import apiJson from "../../utils/apiJson";
import type { LessonVocabulary } from "../types/lessonVocabulary";

export const getLessonVocabularies = async (
  lessonId: number
): Promise<LessonVocabulary[]> => {
  const response = await apiJson.get(`/lessons/${lessonId}/vocabularies`);
  return response.data;
};

export const addVocabularyToLesson = async (
  lessonId: number,
  data: Omit<LessonVocabulary, "id" | "lesson_id">
): Promise<LessonVocabulary> => {
  const response = await apiJson.post(
    `/lessons/${lessonId}/vocabularies`,
    data
  );
  return response.data;
};

export const removeVocabularyFromLesson = async (
  lessonId: number,
  id: number
): Promise<void> => {
  await apiJson.delete(`/lessons/${lessonId}/vocabularies/${id}`);
};
