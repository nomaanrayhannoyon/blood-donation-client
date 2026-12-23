import { apiClient } from "@/lib/api";
import type { ChartPeriod, DonationChart, VolunteerStats } from "@/types/admin";

export const volunteerService = {
  stats: () => apiClient.get<VolunteerStats>("/volunteer/stats"),
  charts: (period: ChartPeriod) =>
    apiClient.get<DonationChart>("/volunteer/charts", { query: { period } }),
};
