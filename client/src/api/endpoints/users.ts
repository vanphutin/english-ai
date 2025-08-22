import apiJson from "../../utils/apiJson";
import type { User } from "../types/user";
import type { UserRole } from "../types/userRole";

export interface GetUsersParams {
  role?: UserRole;
  limit?: number;
  offset?: number;
}

export const getUsers = async (
  params: GetUsersParams = {}
): Promise<User[]> => {
  const response = await apiJson.get("/users", { params });
  return response.data;
};

export const getUser = async (id: number): Promise<User> => {
  const response = await apiJson.get(`/users/${id}`);
  return response.data;
};

export const createUser = async (
  data: Omit<User, "id" | "created_at" | "updated_at">
): Promise<User> => {
  const response = await apiJson.post("/users", data);
  return response.data;
};

export const updateUser = async (
  id: number,
  data: Partial<User>
): Promise<User> => {
  const response = await apiJson.put(`/users/${id}`, data);
  return response.data;
};

export const deleteUser = async (id: number): Promise<void> => {
  await apiJson.delete(`/users/${id}`);
};
