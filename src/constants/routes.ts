export interface ROUTES_DATA {
  HOME: string;
  ROOMS: string;
  ROOM_DETAILS: string;
  LOGIN: string;
  REGISTER: string;
  PROFILE: string;
  ADMIN: string;
  NOT_FOUND: string;
}

export const ROUTES: ROUTES_DATA = {
  HOME: "/",
  ROOMS: "/rooms",
  ROOM_DETAILS: "/rooms/:id",
  LOGIN: "/login",
  REGISTER: "/register",
  PROFILE: "/profile",
  ADMIN: "/admin",
  NOT_FOUND: "*",
};

export const NAVIGATION_MENU_ROUTES = {
  Home: ROUTES.HOME,
  Rooms: ROUTES.ROOMS,
};
