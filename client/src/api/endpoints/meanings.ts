import apiJson from "../../utils/apiJson";
import type { Meaning } from "../types/meaning";

export const getMeanings = async (vocabularyId: number): Promise<Meaning[]> => {
  const response = await apiJson.get(`/vocabularies/${vocabularyId}/meanings`);
  return response.data;
};

export const createMeaning = async (
  vocabularyId: number,
  data: Omit<Meaning, "id" | "vocabulary_id">
): Promise<Meaning> => {
  const response = await apiJson.post(
    `/vocabularies/${vocabularyId}/meanings`,
    data
  );
  return response.data;
};

export const updateMeaning = async (
  vocabularyId: number,
  id: number,
  data: Partial<Meaning>
): Promise<Meaning> => {
  const response = await apiJson.put(
    `/vocabularies/${vocabularyId}/meanings/${id}`,
    data
  );
  return response.data;
};

export const deleteMeaning = async (
  vocabularyId: number,
  id: number
): Promise<void> => {
  await apiJson.delete(`/vocabularies/${vocabularyId}/meanings/${id}`);
};
