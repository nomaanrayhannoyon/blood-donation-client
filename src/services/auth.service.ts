import { apiClient } from "@/lib/api";
import type {
  AuthSession,
  SignInInput,
  SignUpInput,
  TokenResponse,
} from "@/types/auth";

export const authService = {
  signUp: (input: SignUpInput) =>
    apiClient.post<AuthSession>("/auth/sign-up/email", input),
  signIn: (input: SignInInput) =>
    apiClient.post<AuthSession>("/auth/sign-in/email", input),
  signOut: () => apiClient.post<{ success: true }>("/auth/sign-out"),
  getSession: () => apiClient.get<AuthSession>("/auth/get-session"),
  issueToken: () => apiClient.post<TokenResponse>("/auth/token"),
};
