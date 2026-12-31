import { type Room } from "../rooms/rooms.types";

export const USER_ROLES = ["CLIENT", "ADMIN"] as const;

export type UserRole = (typeof USER_ROLES)[number];

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  room: Room | null;
  userType: UserRole;
  active: boolean;
}

export interface CreateUserData {
  name: string;
  email: string;
  password: string;
  phone: string;
}

export interface UpdateUserData {
  newName?: string;
  newPhone?: string;
}
