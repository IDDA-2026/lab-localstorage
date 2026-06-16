"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { isTokenExpired, login as apiLogin } from "../lib/auth-api";

const AuthContext = createContext(null);

function clearStoredAuth() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sessionExpired, setSessionExpired] = useState(false);

  // Read localStorage after mount so the server render stays in sync.
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");

    if (savedToken && savedUser && !isTokenExpired(savedToken)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate auth from localStorage once on mount
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    } else if (savedToken && isTokenExpired(savedToken)) {
      clearStoredAuth();
      setSessionExpired(true);
    } else if (savedToken || savedUser) {
      clearStoredAuth();
    }

    setLoading(false);
  }, []);

  async function login(email, password) {
    const result = await apiLogin(email, password);

    setUser(result.user);
    setToken(result.token);

    localStorage.setItem("token", result.token);
    localStorage.setItem("user", JSON.stringify(result.user));

    return result;
  }

  function logout() {
    setUser(null);
    setToken(null);
    clearStoredAuth();
  }

  const value = {
    user,
    token,
    isAuthenticated: !!user,
    loading,
    sessionExpired,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}
