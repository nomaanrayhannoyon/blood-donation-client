import type { Paginated, QueryParams } from "./api";
import type { BloodGroup, PublicUser, UserRole, UserStatus } from "./user";
import type { DonationStatus } from "./donation";

export interface AdminStats {
  users: {
    total: number;
    donors: number;
    volunteers: number;
    admins: number;
    active: number;
    blocked: number;
  };
  requests: {
    total: number;
    pending: number;
    inprogress: number;
    done: number;
    canceled: number;
  };
  funding: {
    totalAmount: number;
    completedDonations: number;
    pendingDonations: number;
    currency: string;
  };
}

export interface AdminUserQuery extends QueryParams {
  page?: number;
  limit?: number;
  role?: UserRole;
  status?: UserStatus;
  district?: string;
  search?: string;
}

export type AdminUsers = Paginated<PublicUser>;

export interface DonorSearchQuery extends QueryParams {
  page?: number;
  limit?: number;
  bloodGroup?: BloodGroup;
  district?: string;
  upazila?: string;
}

export interface PublicDonor {
  id: string;
  name: string;
  image: string | null;
  bloodGroup: BloodGroup | null;
  district: string | null;
  upazila: string | null;
  phone: string | null;
}

export type DonorSearchResult = Paginated<PublicDonor>;

export interface RequestStatusUpdate {
  status: DonationStatus;
}

export type ChartPeriod = "daily" | "weekly" | "monthly";

export interface DonationChartPoint {
  label: string;
  count: number;
}

export interface DonationChart {
  period: ChartPeriod;
  points: DonationChartPoint[];
}

export interface VolunteerStats {
  donors: number;
  funding: number;
  requests: number;
  currency: string;
}
