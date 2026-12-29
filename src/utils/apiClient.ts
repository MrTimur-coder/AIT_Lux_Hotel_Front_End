import axios from "axios";

export const apiClient = axios.create({ baseURL: "/api" });

export const getErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    const message = error.response?.data?.message;

    if (Array.isArray(message)) {
      return message.join(". ");
    }

    if (typeof message === "string") {
      return message;
    }

    return "Server is not available. Please try again later";
  }

  return "Something went wrong";
};
