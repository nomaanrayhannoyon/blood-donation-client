import { apiClient } from "@/lib/api";
import type {
  AdminStats,
  AdminUserQuery,
  AdminUsers,
  ChartPeriod,
  DonationChart,
  RequestStatusUpdate,
} from "@/types/admin";
import type { DonationRequestDetail } from "@/types/donation";
import type { Paginated, QueryParams } from "@/types/api";
import type { DonationRequest } from "@/types/donation";
import type { PublicUser } from "@/types/user";
import type { UserRole, UserStatus } from "@/types/user";

export const adminService = {
  stats: () => apiClient.get<AdminStats>("/admin/stats"),
  charts: (period: ChartPeriod) =>
    apiClient.get<DonationChart>("/admin/charts", { query: { period } }),
  users: (query?: AdminUserQuery) =>
    apiClient.get<AdminUsers>("/admin/users", { query }),
  setRole: (id: string, role: UserRole) =>
    apiClient.patch<PublicUser>(`/admin/users/${id}/role`, { role }),
  setStatus: (id: string, status: UserStatus) =>
    apiClient.patch<PublicUser>(`/admin/users/${id}/status`, { status }),
  allRequests: (query?: QueryParams) =>
    apiClient.get<Paginated<DonationRequest>>("/donations/all", { query }),
  setRequestStatus: (id: string, status: RequestStatusUpdate["status"]) =>
    apiClient.patch<DonationRequestDetail>(`/donations/${id}/status`, { status }),
};
