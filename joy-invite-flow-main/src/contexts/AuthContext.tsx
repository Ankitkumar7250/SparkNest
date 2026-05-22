import { createContext, useContext, useEffect, useMemo, useState } from "react";
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:4000/api";

interface User { id: string; name: string; email: string; role?: string; isAdmin?: boolean; isSystemAdmin?: boolean; }
interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  registerOwner: (name: string, email: string, password: string, secret: string) => Promise<boolean>;
  logout: () => void;
  lastError: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const setAuthToken = (token: string | null) => {
  if (token) {
    window.localStorage.setItem("authToken", token);
    axios.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    window.localStorage.removeItem("authToken");
    delete axios.defaults.headers.common.Authorization;
  }
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [lastError, setLastError] = useState<string>("");

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    const stored = localStorage.getItem("appUser");
    if (token) setAuthToken(token);
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const resp = await axios.post(`${API_BASE}/auth/login`, { email, password });
      setUser(resp.data.user);
      setAuthToken(resp.data.token);
      localStorage.setItem("appUser", JSON.stringify(resp.data.user));
      setLastError("");
      return true;
    } catch (error: any) {
      const errMsg = error.response?.data?.message || error.message || "Login failed";
      setLastError(errMsg);
      console.error("❌ Login error:", errMsg);
      return false;
    }
  };

  const register = async (name: string, email: string, password: string) => {
    try {
      const resp = await axios.post(`${API_BASE}/register`, { name, email, password });
      setUser(resp.data.user);
      setAuthToken(resp.data.token);
      localStorage.setItem("appUser", JSON.stringify(resp.data.user));
      setLastError("");
      return true;
    } catch (error: any) {
      const errMsg = error.response?.data?.message || error.message || "Registration failed";
      setLastError(errMsg);
      console.error("❌ Register error:", errMsg);
      return false;
    }
  };

  const registerOwner = async (name: string, email: string, password: string, secret: string) => {
    try {
      const resp = await axios.post(`${API_BASE}/register-system-admin`, { name, email, password, secretKey: secret });
      setUser(resp.data.user);
      setAuthToken(resp.data.token);
      localStorage.setItem("appUser", JSON.stringify(resp.data.user));
      setLastError("");
      return true;
    } catch (error: any) {
      const errMsg = error.response?.data?.message || error.message || "Owner registration failed";
      setLastError(errMsg);
      console.error("❌ Owner register error:", errMsg);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    setAuthToken(null);
    localStorage.removeItem("appUser");
    setLastError("");
  };

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      login,
      register,
      registerOwner,
      logout,
      lastError,
    }),
    [user, lastError]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be within AuthProvider");
  return ctx;
}
