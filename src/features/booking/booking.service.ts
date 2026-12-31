import { apiClient } from "../../utils/apiClient";

import { type User } from "../users/users.types";

export const bookRoom = async (
  userId: number,
  roomId: number,
): Promise<User> => {
  const response = await apiClient.put<User>(`/users/${userId}/${roomId}`);
  return response.data;
};

export const cancelBooking = async (userId: number): Promise<User> => {
  const response = await apiClient.put<User>(`/users/cancel/${userId}`);
  return response.data;
};
