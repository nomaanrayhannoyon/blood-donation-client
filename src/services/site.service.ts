import { apiClient } from "@/lib/api";
import type { PublicStats } from "@/types/site";

export const siteService = {
  publicStats: () => apiClient.get<PublicStats>("/stats"),
};
