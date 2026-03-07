import { createContext, useContext, useCallback, type ReactNode } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { User } from "@shared/schema";

type AuthUser = Pick<User, "id" | "name" | "email" | "role">;

interface AuthContextType {
  user: AuthUser | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<AuthUser>;
  signup: (name: string, email: string, password: string, role: string) => Promise<AuthUser>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

async function fetchWithError(url: string, options?: RequestInit) {
  const res = await fetch(url, {
    ...options,
    headers: { "Content-Type": "application/json", ...options?.headers },
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({ message: "Request failed" }));
    throw new Error(data.message || "Request failed");
  }
  return res.json();
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();

  const { data: user, isLoading } = useQuery<AuthUser | null>({
    queryKey: ["auth-user"],
    queryFn: async () => {
      try {
        return await fetchWithError("/api/auth/me");
      } catch {
        return null;
      }
    },
    staleTime: Infinity,
    retry: false,
  });

  const login = useCallback(async (email: string, password: string) => {
    const user = await fetchWithError("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    queryClient.setQueryData(["auth-user"], user);
    return user;
  }, [queryClient]);

  const signup = useCallback(async (name: string, email: string, password: string, role: string) => {
    const user = await fetchWithError("/api/auth/signup", {
      method: "POST",
      body: JSON.stringify({ name, email, password, role }),
    });
    queryClient.setQueryData(["auth-user"], user);
    return user;
  }, [queryClient]);

  const logout = useCallback(async () => {
    await fetchWithError("/api/auth/logout", { method: "POST" });
    queryClient.setQueryData(["auth-user"], null);
  }, [queryClient]);

  return (
    <AuthContext.Provider value={{ user: user ?? null, isLoading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
