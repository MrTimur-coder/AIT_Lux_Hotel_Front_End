import { apiClient } from "../../utils/apiClient";

import { type CreateUserData, type User } from "../users/users.types";
import { type LoginData, type AccessToken } from "./auth.types";

export const register = async (data: CreateUserData): Promise<AccessToken> => {
  const response = await apiClient.post<AccessToken>("/auth/register", data);
  return response.data;
};

export const login = async (data: LoginData): Promise<AccessToken> => {
  const response = await apiClient.post<AccessToken>("/auth/login", data);
  return response.data;
};

export const getMe = async (): Promise<User> => {
  const response = await apiClient.get<User>("/auth/me");
  return response.data;
};
