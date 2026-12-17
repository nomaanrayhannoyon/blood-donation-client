import { apiClient } from "@/lib/api";
import type {
  CheckoutInput,
  CheckoutResult,
  FundingHistory,
  FundingRecord,
  FundingStats,
  VerifyInput,
} from "@/types/funding";
import type { QueryParams } from "@/types/api";

export const fundingService = {
  history: (query?: QueryParams) =>
    apiClient.get<FundingHistory>("/funding", { query }),
  stats: () => apiClient.get<FundingStats>("/funding/stats"),
  checkout: (input: CheckoutInput) =>
    apiClient.post<CheckoutResult>("/funding/checkout", input),
  verify: (input: VerifyInput) =>
    apiClient.post<FundingRecord>("/funding/verify", input),
};
