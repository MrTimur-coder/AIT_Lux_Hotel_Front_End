import { type RoomType } from "../../rooms.types";

export interface RoomFiltersValue {
  type: RoomType | "";
  maxPrice: string;
  onlyFree: boolean;
}

export interface RoomFiltersProps {
  value: RoomFiltersValue;
  onChange: (value: RoomFiltersValue) => void;
}
