import { useState, useEffect, type ReactNode } from "react";
import { isAxiosError } from "axios";

import { type User } from "../features/users/users.types";
import { getMe } from "../features/auth/auth.service";
import { getToken, saveToken, removeToken } from "../utils/tokenStorage";
import { CurrentUserContext } from "./useCurrentUser";

function CurrentUserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(() => getToken() !== null);

  useEffect(() => {
    if (!getToken()) {
      return;
    }

    getMe()
      .then(setUser)
      .catch((error: unknown) => {
        // The token has expired or the user was deleted
        if (isAxiosError(error) && error.response?.status === 401) {
          removeToken();
        }
      })
      .finally(() => setIsLoading(false));
  }, []);

  const signIn = async (accessToken: string) => {
    saveToken(accessToken);
    setUser(await getMe());
  };

  const signOut = () => {
    removeToken();
    setUser(null);
  };

  return (
    <CurrentUserContext value={{ user, isLoading, setUser, signIn, signOut }}>
      {children}
    </CurrentUserContext>
  );
}

export default CurrentUserProvider;
