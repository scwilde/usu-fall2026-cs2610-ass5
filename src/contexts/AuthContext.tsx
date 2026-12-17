import type { ReactNode } from "react";
import { createContext, useState, useEffect, useContext } from "react";

type AuthState =
  | { status: "loading" }
  | { status: "anonymous" }
  | { status: "auth", username: string }

type FormResult =
  | { is_ok: true }
  | { is_ok: false, msg: string }
type AuthContextType = AuthState & {
  register: (username: string, password: string) => Promise<FormResult>,
  login: (username: string, password: string) => Promise<FormResult>,
  logout: () => Promise<void>
}
const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>({ status: "loading" })

  useEffect(() => {
    async function fetchMe() {
      const res = await fetch('/api/me')
      switch (res.status) {
        case 200:
          setAuthState({
            status: "auth",
            username: (await res.json()).username
          })
          break
        case 401:
          setAuthState({
            status: "anonymous"
          })
          break
      }
    }
    console.log("AuthProvider mounted")
    fetchMe()
    return () => console.log("AuthProvider unmounted")
  }, [])

  async function register(username: string, password: string): Promise<FormResult> {
    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    })
    switch (res.status) {
      case 200:
        setAuthState({ status: "auth", username })
        return { is_ok: true }
      case 403:
        return { is_ok: false, msg: "Not allowed to register" }
      case 500:
        return { is_ok: false, msg: "Something went wrong" }
      default:
        return { is_ok: false, msg: `Unknown API response: ${res.status}` }
    }
  }

  async function login(username: string, password: string): Promise<FormResult> {
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    })
    switch (res.status) {
      case 200:
        setAuthState({ status: "auth", username })
        return { is_ok: true }
      case 401:
        return { is_ok: false, msg: "Authentication failed" }
      case 403:
        return { is_ok: false, msg: "Not allowed to register" }
      case 500:
        return { is_ok: false, msg: "Something went wrong" }
      default:
        return { is_ok: false, msg: `Unknown API response: ${res.status}` }
    }
  }

  async function logout() {
    await fetch("/api/logout", { method: "POST" })
    setAuthState({ status: "anonymous" })
  }

  return (
    <AuthContext.Provider value={{ ...authState, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextType {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('UseAuth must be called inside <AuthProvider>')
  return ctx
}
