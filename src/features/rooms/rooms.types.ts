export const ROOM_TYPES = ["STANDARD", "PREMIUM", "LUX"] as const; 

export type RoomType = (typeof ROOM_TYPES)[number]; 

export interface Room {
  id: number;
  number: number;
  numberOfRooms: number;
  type: RoomType;
  pricePerNight: number;
  isBooked: boolean;
}

export interface CreateRoomData {
  number: number;
  numberOfRooms: number;
  type: RoomType;
  pricePerNight: number;
}