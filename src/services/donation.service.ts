import { apiClient } from "@/lib/api";
import type { Paginated } from "@/types/api";
import type {
  CreateDonationInput,
  DonationListQuery,
  DonationRequest,
  DonationRequestDetail,
  DonationStatus,
  UpdateDonationInput,
} from "@/types/donation";

export const donationService = {
  listPublic: (query?: DonationListQuery) =>
    apiClient.get<Paginated<DonationRequest>>("/donations", { query }),
  getById: (id: string) =>
    apiClient.get<DonationRequestDetail>(
      `/donations/${encodeURIComponent(id)}`
    ),
  create: (input: CreateDonationInput) =>
    apiClient.post<DonationRequestDetail>("/donations", input),
  listMine: (query?: DonationListQuery) =>
    apiClient.get<Paginated<DonationRequest>>("/donations/mine", { query }),
  updateMine: (id: string, input: UpdateDonationInput) =>
    apiClient.patch<DonationRequestDetail>(
      `/donations/mine/${encodeURIComponent(id)}`,
      input
    ),
  deleteMine: (id: string) =>
    apiClient.delete<{ id: string }>(
      `/donations/mine/${encodeURIComponent(id)}`
    ),
  donate: (id: string) =>
    apiClient.post<DonationRequestDetail>(
      `/donations/${encodeURIComponent(id)}/donate`
    ),
  manageStatus: (id: string, status: DonationStatus) =>
    apiClient.patch<DonationRequestDetail>(
      `/donations/${encodeURIComponent(id)}/status`,
      { status }
    ),
};
