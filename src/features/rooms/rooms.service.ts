import { apiClient } from "../../utils/apiClient";

import { type CreateRoomData, type Room, type RoomType } from "./rooms.types";

export const createRoom = async (data: CreateRoomData): Promise<Room> => {
  const response = await apiClient.post<Room>("/rooms", data);
  return response.data;
};

export const getRooms = async (): Promise<Room[]> => {
  const response = await apiClient.get<Room[]>("/rooms");
  return response.data;
};

export const getRoomById = async (id: number): Promise<Room> => {
  const response = await apiClient.get<Room>(`/rooms/${id}`);
  return response.data;
};

export const setRoomType = async (
  id: number,
  type: RoomType,
): Promise<void> => {
  await apiClient.put(`/rooms/${id}/type/${type}`);
};

export const deleteRoom = async (id: number): Promise<void> => {
  await apiClient.delete(`/rooms/${id}`);
};
