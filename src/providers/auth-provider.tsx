"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { api } from "@/lib/api";
import type { AuthResponse, AuthUser, LoginInput, RegisterInput } from "@/types/user";

interface AuthContextValue {
  /** Current user, or null when signed out. */
  user: AuthUser | null;
  /** True until the initial /api/auth/me check has settled. */
  loading: boolean;
  login: (input: LoginInput) => Promise<AuthUser>;
  register: (input: RegisterInput) => Promise<AuthUser>;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  /**
   * Reads the HTTPOnly JWT (and, right after Google OAuth, the BetterAuth
   * session) on every cold load. Never redirects — private routes wait on
   * `loading` so a page reload keeps the user signed in.
   *
   * Written as a promise chain so every state update happens inside a
   * callback (never synchronously in the mount effect).
   */
  const refresh = useCallback(() => {
    return api<AuthResponse>("/api/auth/me")
      .then((res) => setUser(res.user ?? null))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const login = useCallback(async (input: LoginInput) => {
    const res = await api<AuthResponse>("/api/auth/login", {
      method: "POST",
      body: input,
    });
    if (res.user) setUser(res.user);
    return res.user as AuthUser;
  }, []);

  const register = useCallback(async (input: RegisterInput) => {
    const res = await api<AuthResponse>("/api/auth/register", {
      method: "POST",
      body: input,
    });
    if (res.user) setUser(res.user);
    return res.user as AuthUser;
  }, []);

  const logout = useCallback(async () => {
    try {
      await api("/api/auth/logout", { method: "POST" });
    } finally {
      setUser(null);
    }
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({ user, loading, login, register, logout, refresh }),
    [user, loading, login, register, logout, refresh],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return context;
}
