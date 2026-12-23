"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { authService } from "@/services/auth.service";
import type { SessionUser, TokenResponse } from "@/types/auth";

interface AuthContextValue {
  user: SessionUser | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  refresh: () => Promise<SessionUser | null>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refresh = useCallback(async () => {
    setIsLoading(true);
    try {
      const session = await authService.getSession();
      let restoredUser = session?.user ?? null;
      if (restoredUser) {
        try {
          // Backend reloads from MongoDB, so role/block changes take effect
          // immediately even if Better Auth's cookie cache is still warm.
          restoredUser = await authService.getMe();
        } catch {
          // Fall back to the cached session user if the profile lookup fails.
        }
      }
      setUser(restoredUser);

      let restoredToken: string | null = null;
      if (restoredUser) {
        try {
          const issued: TokenResponse = await authService.issueToken();
          restoredToken = issued.token;
        } catch {
          // The session cookie still authenticates protected endpoints.
        }
      }
      setToken(restoredToken);
      return restoredUser;
    } catch {
      setUser(null);
      setToken(null);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const signOut = useCallback(async () => {
    try {
      await authService.signOut();
    } finally {
      setUser(null);
      setToken(null);
    }
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      isLoading,
      isAuthenticated: user !== null,
      refresh,
      signOut,
    }),
    [user, token, isLoading, refresh, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
