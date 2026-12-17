import { apiClient } from "@/lib/api";

export const chatService = {
  ask: (message: string) =>
    apiClient.post<{ message: string }>("/chat", { message }),
};
