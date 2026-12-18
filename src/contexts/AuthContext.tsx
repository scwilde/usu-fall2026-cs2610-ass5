import type { ReactNode } from "react";
import { createContext, useState, useEffect, useContext } from "react";
import * as AuthApi from "../api/auth";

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
      try {
        const res = await AuthApi.getMe()
        switch (res.status) {
          case "ok":
            setAuthState({ status: "auth", username: res.username })
            break
          case "no session":
            setAuthState({ status: "anonymous" })
            break
          case "api error":
            console.error(`something went wrong in the auth API: ${res.message}`)
            setAuthState({ status: "anonymous" })
            break
          case "bad response":
            console.error(`auth API returned an unknown response: ${res.code} ${res.message}`)
            setAuthState({ status: "anonymous" })
            break
        }
      } catch (err) {
        console.error("Could not reach auth API:", err)
        setAuthState({ status: "anonymous" })
      }
    }
    fetchMe()
  }, [])

  async function register(username: string, password: string): Promise<FormResult> {
    const res = await AuthApi.postRegister(username, password)
    switch (res.status) {
      case "ok":
        setAuthState({ status: "auth", username })
        return { is_ok: true }
      case "already logged in":
        return { is_ok: false, msg: "Already logged in" }
      case "username taken":
        return { is_ok: false, msg: "Username is already taken" }
      case "api error":
        return { is_ok: false, msg: `Something went wrong: ${res.message}` }
      case "bad response":
        return { is_ok: false, msg: `Unknown auth API response: ${res.code} ${res.message}` }
      case "fetch error":
        console.error(res.err)
        return { is_ok: false, msg: `Could not reach the auth API` }
    }
  }

  async function login(username: string, password: string): Promise<FormResult> {
    const res = await AuthApi.postLogin(username, password)
    switch (res.status) {
      case "ok":
        setAuthState({ status: "auth", username })
        return { is_ok: true }
      case "auth failed":
        return { is_ok: false, msg: "Invalid username or password" }
      case "already logged in":
        return { is_ok: false, msg: "Already logged in" }
      case "api error":
        return { is_ok: false, msg: "Something went wrong" }
      case "bad response":
        return { is_ok: false, msg: `Unknown auth API response: ${res.code} ${res.message}` }
      case "fetch error":
        console.error(res.err)
        return { is_ok: false, msg: "Could not reach the auth API" }
    }
  }

  async function logout() {
    try {
      const res = await AuthApi.postLogout()
      if (res.status === "ok") {
        setAuthState({ status: "anonymous" })
      } else {
        console.error("Logout failed:", res)
      }
    } catch (err) {
      console.error("Logout failed:", err)
    }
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
