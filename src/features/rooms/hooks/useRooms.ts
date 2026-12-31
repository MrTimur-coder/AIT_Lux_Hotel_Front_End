import { useState, useEffect } from "react";

import { getErrorMessage } from "../../../utils/apiClient";
import { getRooms } from "../rooms.service";
import { type Room } from "../rooms.types";

export const useRooms = () => {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    getRooms()
      .then((data) => {
        setRooms(data);
        setError("");
      })
      .catch((error: unknown) => setError(getErrorMessage(error)))
      .finally(() => setIsLoading(false));
  }, [reloadCount]);

  // Changing reloadCount starts useEffect again
  const reload = () => setReloadCount((count) => count + 1);

  return { rooms, isLoading, error, reload };
};
