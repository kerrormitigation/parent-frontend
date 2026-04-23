"use client"

import React, { createContext, useContext, useState, useEffect } from "react"

const AUTH_KEY = "parent_portal_auth"

const AuthContext = createContext({
  isLoggedIn: false,
  user: null,
  login: async () => {},
  logout: () => {},
})

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  useEffect(() => {
    try {
      const raw = typeof window !== "undefined" && localStorage.getItem(AUTH_KEY)
      if (raw) {
        const data = JSON.parse(raw)
        if (data?.email) setUser({ email: data.email })
      }
    } catch (_) {}
  }, [])

  const login = async (email, password) => {
    // Mock: accept any non-empty email/password
    if (!email?.trim() || !password?.trim()) return { ok: false, error: "Email and password required" }
    const u = { email: email.trim() }
    setUser(u)
    try {
      localStorage.setItem(AUTH_KEY, JSON.stringify(u))
    } catch (_) {}
    return { ok: true }
  }

  const logout = () => {
    setUser(null)
    try {
      localStorage.removeItem(AUTH_KEY)
    } catch (_) {}
  }

  return (
    <AuthContext.Provider value={{ isLoggedIn: !!user, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}
