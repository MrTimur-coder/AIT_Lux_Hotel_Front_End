import { apiClient } from "../../utils/apiClient";

import { type UpdateUserData, type User, type UserRole } from "./users.types";

export const getUsers = async (): Promise<User[]> => {
  const response = await apiClient.get<User[]>("/users");
  return response.data;
};

export const updateUser = async (
  id: number,
  data: UpdateUserData,
): Promise<User> => {
  const response = await apiClient.put<User>(`/users/${id}`, data);
  return response.data;
};

export const deleteUser = async (id: number): Promise<void> => {
  await apiClient.delete(`/users/${id}`);
};

export const restoreUser = async (id: number): Promise<User> => {
  const response = await apiClient.put<User>(`/users/${id}/restore`);
  return response.data;
};

export const setUserRole = async (
  id: number,
  role: UserRole,
): Promise<void> => {
  await apiClient.put(`/users/${id}/set-role/${role}`);
};
