import { apiClient } from "@/lib/api";
import type { PublicUser, UpdateProfileInput } from "@/types/user";

export const userService = {
  getMe: () => apiClient.get<PublicUser>("/users/me"),
  updateMe: (input: UpdateProfileInput) =>
    apiClient.patch<PublicUser>("/users/me", input),
};
