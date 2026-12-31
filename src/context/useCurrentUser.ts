import { createContext, useContext } from "react";

import { type User } from "../features/users/users.types";

export interface CurrentUserContextValue {
  user: User | null;
  isLoading: boolean;
  setUser: (user: User) => void;
  signIn: (accessToken: string) => Promise<void>;
  signOut: () => void;
}

export const CurrentUserContext = createContext<CurrentUserContextValue | null>(
  null,
);

export const useCurrentUser = (): CurrentUserContextValue => {
  const context = useContext(CurrentUserContext);

  if (!context) {
    throw new Error("useCurrentUser must be used inside CurrentUserProvider");
  }

  return context;
};
