import type { BloodGroup } from "./user";
import type { QueryParams } from "./api";

export type DonationStatus = "pending" | "inprogress" | "done" | "canceled";

export interface DonationRequester {
  name: string;
  phone: string | null;
  bloodGroup: BloodGroup | null;
  email?: string;
}

export interface DonationRequest {
  id: string;
  requester: DonationRequester;
  recipientName: string;
  district: string;
  upazila: string;
  bloodGroup: BloodGroup;
  donationDate: string;
  donationTime: string;
  hospital: string;
  address: string;
  message: string | null;
  status: DonationStatus;
  createdAt: string;
}

export interface DonationRequestDetail extends DonationRequest {
  requester: DonationRequester & { email: string };
  updatedAt: string;
}

export interface DonationListQuery extends QueryParams {
  page?: number;
  limit?: number;
  status?: DonationStatus;
  district?: string;
  bloodGroup?: BloodGroup;
}

export interface CreateDonationInput {
  recipientName: string;
  district: string;
  upazila: string;
  bloodGroup: BloodGroup;
  donationDate: string;
  donationTime: string;
  hospital: string;
  address: string;
  message?: string | null;
}

export interface UpdateDonationInput extends Partial<CreateDonationInput> {
  status?: "done" | "canceled";
}
