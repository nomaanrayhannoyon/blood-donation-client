export type FundingMethod = "sslcommerz";
export type FundingStatus = "pending" | "completed" | "failed";

export interface FundingRecord {
  id: string;
  donorName: string;
  amount: number;
  currency: string;
  method: FundingMethod;
  status: FundingStatus;
  createdAt: string;
}

export interface FundingStats {
  totalAmount: number;
  totalDonations: number;
  completedDonations: number;
  currency: string;
}

export interface FundingHistory {
  items: FundingRecord[];
  total: number;
  page: number;
  limit: number;
}

export interface CheckoutInput {
  amount: number;
  method: FundingMethod;
}

export interface CheckoutResult {
  url: string;
  transactionId: string;
}

export interface VerifyInput {
  val_id: string;
  tran_id: string;
  amount?: number;
  currency?: string;
  status?: string;
  verify_key?: string;
}
