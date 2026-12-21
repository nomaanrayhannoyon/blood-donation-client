import { apiClient } from "@/lib/api";
import type { VolunteerStats } from "@/types/admin";

export const volunteerService = {
  stats: () => apiClient.get<VolunteerStats>("/volunteer/stats"),
};
