import apiJson from "../../utils/apiJson";
import type { Lesson, LessonLevel } from "../types/lesson";

export interface GetLessonsParams {
  level?: LessonLevel;
  limit?: number;
  offset?: number;
}

export const getLessons = async (
  folderId: number,
  params: GetLessonsParams = {}
): Promise<Lesson[]> => {
  const response = await apiJson.get(`/folders/${folderId}/lessons`, {
    params,
  });

  return response.data;
};

export const getLesson = async (
  folderId: number,
  id: number
): Promise<Lesson> => {
  const response = await apiJson.get(`/folders/${folderId}/lessons/${id}`);
  return response.data;
};

export const createLesson = async (
  folderId: number,
  data: Omit<Lesson, "id" | "folder_id" | "created_at" | "updated_at">
): Promise<Lesson> => {
  const response = await apiJson.post(`/folders/${folderId}/lessons`, data);
  return response.data;
};

export const updateLesson = async (
  folderId: number,
  id: number,
  data: Partial<Lesson>
): Promise<Lesson> => {
  const response = await apiJson.put(
    `/folders/${folderId}/lessons/${id}`,
    data
  );
  return response.data;
};

export const deleteLesson = async (
  folderId: number,
  id: number
): Promise<void> => {
  await apiJson.delete(`/folders/${folderId}/lessons/${id}`);
};
