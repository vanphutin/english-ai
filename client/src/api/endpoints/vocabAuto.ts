import apiJson from "../../utils/apiJson";
import type { Vocabulary } from "../types/vocabulary";

export const generateVocabulary = async (word: string): Promise<Vocabulary> => {
  const response = await apiJson.post("/ai/vocab/auto", { word });
  return response.data.data; // Adjust based on actual response structure
};
