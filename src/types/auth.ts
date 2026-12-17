import type { BloodGroup, UserRole, UserStatus } from "./user";

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  image: string | null;
  role: UserRole;
  status: UserStatus;
}

export interface AuthSession {
  user: SessionUser | null;
  session: {
    id: string;
    userId: string;
    expiresAt: string;
  } | null;
}

/** Mirrors the Better Auth signup body: core fields + writable user fields. */
export interface SignUpInput {
  name: string;
  email: string;
  password: string;
  image?: string | null;
  bloodGroup?: BloodGroup | null;
  district?: string | null;
  upazila?: string | null;
}

export interface SignInInput {
  email: string;
  password: string;
}

export interface TokenResponse {
  token: string;
  tokenType: string;
  expiresIn: number;
}
