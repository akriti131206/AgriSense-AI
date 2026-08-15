import { createContext, useContext, useState, useMemo } from "react";
import usersData from "../data/users.json";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Mock login: matches by role, or defaults to the farmer profile.
  const login = (email, role = "farmer") => {
    const match =
      usersData.find((u) => u.email.toLowerCase() === (email || "").toLowerCase()) ||
      usersData.find((u) => u.role === role) ||
      usersData[0];
    setUser(match);
    return match;
  };

  const logout = () => setUser(null);

  const value = useMemo(() => ({ user, login, logout, isAuthenticated: !!user }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
