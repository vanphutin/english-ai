import apiJson from "../../utils/apiJson";
import type { WordType } from "../types/wordType";

export const getWordTypes = async (): Promise<WordType[]> => {
  const response = await apiJson.get("/word-types");
  return response.data;
};

export const getWordType = async (id: number): Promise<WordType> => {
  const response = await apiJson.get(`/word-types/${id}`);
  return response.data;
};

export const createWordType = async (
  data: Omit<WordType, "id">
): Promise<WordType> => {
  const response = await apiJson.post("/word-types", data);
  return response.data;
};

export const updateWordType = async (
  id: number,
  data: Partial<WordType>
): Promise<WordType> => {
  const response = await apiJson.put(`/word-types/${id}`, data);
  return response.data;
};

export const deleteWordType = async (id: number): Promise<void> => {
  await apiJson.delete(`/word-types/${id}`);
};
