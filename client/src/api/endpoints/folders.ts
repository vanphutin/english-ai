import apiJson from "../../utils/apiJson";
import type { Folder } from "../types/folder";

export interface GetFoldersParams {
  user_id?: number;
  is_public?: boolean;
  limit?: number;
  offset?: number;
}

export const getFolders = async (
  params: GetFoldersParams = {}
): Promise<Folder[]> => {
  const response = await apiJson.get("/folders", { params });
  return response.data;
};

export const getFolder = async (id: number): Promise<Folder> => {
  const response = await apiJson.get(`/folders/${id}`);
  return response.data;
};

export const createFolder = async (
  data: Omit<Folder, "id" | "created_at" | "updated_at">
): Promise<Folder> => {
  const response = await apiJson.post("/folders", data);
  return response.data;
};

export const updateFolder = async (
  id: number,
  data: Partial<Folder>
): Promise<Folder> => {
  const response = await apiJson.put(`/folders/${id}`, data);
  return response.data;
};

export const deleteFolder = async (id: number): Promise<void> => {
  await apiJson.delete(`/folders/${id}`);
};
