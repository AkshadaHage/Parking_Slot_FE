"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

interface AuthContextType {
  token: string | null
  role: "Admin" | "User" | null
  isAuthenticated: boolean
  login: (token: string, role: "Admin" | "User") => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null)
  const [role, setRole] = useState<"Admin" | "User" | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  // Restore session from localStorage on mount
  useEffect(() => {
    const storedToken = localStorage.getItem("token")
    const storedRole = localStorage.getItem("role") as "Admin" | "User" | null

    if (storedToken && storedRole) {
      setToken(storedToken)
      setRole(storedRole)
      setIsAuthenticated(true)
    }
  }, [])

 const login = (newToken: string, newRole: "Admin" | "User" | string) => {
  const normalizedRole =
    newRole?.toLowerCase() === "admin"
      ? "Admin"
      : newRole?.toLowerCase() === "user"
      ? "User"
      : null

  setToken(newToken)
  setRole(normalizedRole as "Admin" | "User" | null)
  setIsAuthenticated(true)
  localStorage.setItem("token", newToken)
  if (normalizedRole) localStorage.setItem("role", normalizedRole)
}


  const logout = () => {
    setToken(null)
    setRole(null)
    setIsAuthenticated(false)
    localStorage.removeItem("token")
    localStorage.removeItem("role")
  }

  return <AuthContext.Provider value={{ token, role, isAuthenticated, login, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
