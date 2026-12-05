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

import { authClient } from "@/lib/auth-client";
import type { AuthUser, LoginInput, RegisterInput } from "@/types/user";

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  login: (input: LoginInput) => Promise<AuthUser>;
  register: (input: RegisterInput & { image?: string; photoURL?: string }) => Promise<AuthUser>;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  // Check the current Better Auth session
  const refresh = useCallback(async () => {
    try {
      const { data, error } = await authClient.getSession();

      if (error) {
        throw error;
      }

      setUser((data?.user ?? null) as AuthUser | null);
    } catch (error) {
      console.error("Session check failed:", error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  // Check session when the application loads
  useEffect(() => {
    void refresh();
  }, [refresh]);

  // Register a new user
  const register = useCallback(
    async (input: RegisterInput & { image?: string; photoURL?: string }) => {
      const photo = (input.image || input.photoURL || "").trim();

      const { data, error } = await authClient.signUp.email({
        name: input.name.trim(),
        email: input.email.trim(),
        password: input.password,
        ...(photo ? { image: photo } : {}),
      });

      if (error) {
        throw new Error(error.message || "Could not create your account");
      }

      if (!data?.user) {
        throw new Error("Registration failed. User was not returned.");
      }

      const resolvedUser = {
        ...data.user,
        image: data.user.image || photo || null,
      } as AuthUser;

      setUser(resolvedUser);

      return resolvedUser;
    },
    [],
  );

  // Sign in an existing user
  const login = useCallback(async (input: LoginInput) => {
    const { data, error } = await authClient.signIn.email({
      email: input.email.trim(),
      password: input.password,
    });

    if (error) {
      throw new Error(error.message || "Could not sign in");
    }

    if (!data?.user) {
      throw new Error("Login failed. User was not returned.");
    }

    setUser(data.user as AuthUser);

    return data.user as AuthUser;
  }, []);

  // Sign out the current user
  const logout = useCallback(async () => {
    try {
      const result = await authClient.signOut();

      console.log("Better Auth sign out response:", result);

      if (result.error) {
        throw new Error(result.error.message || "Could not sign out");
      }

      setUser(null);
    } catch (error) {
      console.error("Sign out error:", error);
      throw error;
    }
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      login,
      register,
      logout,
      refresh,
    }),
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