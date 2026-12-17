import { apiClient } from "@/lib/api";
import type { DonorSearchQuery, DonorSearchResult } from "@/types/admin";

export const directoryService = {
  searchDonors: (query: DonorSearchQuery) =>
    apiClient.get<DonorSearchResult>("/users/donors", { query }),
};
