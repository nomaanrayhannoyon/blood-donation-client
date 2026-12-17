export type UserRole = "admin" | "donor" | "volunteer";
export type UserStatus = "active" | "blocked";
export type BloodGroup = "A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-";

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  image: string | null;
  role: UserRole;
  status: UserStatus;
  bloodGroup: BloodGroup | null;
  phone: string | null;
  district: string | null;
  upazila: string | null;
  dateOfBirth: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateProfileInput {
  name?: string;
  /** `avatar` is accepted as an alias for the stored `image` field. */
  image?: string | null;
  avatar?: string | null;
  phone?: string | null;
  bloodGroup?: BloodGroup | null;
  district?: string | null;
  upazila?: string | null;
  dateOfBirth?: string | null;
}
