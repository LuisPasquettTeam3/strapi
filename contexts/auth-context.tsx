"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { strapiService } from "@/lib/strapi"

export interface User {
  id: number
  email: string
  name: string
  role: "client" | "admin"
  phone?: string
  createdAt: string
}

interface AuthState {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
}

interface AuthContextType {
  state: AuthState
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  register: (data: RegisterData) => Promise<{ success: boolean; error?: string }>
  logout: () => void
}

interface RegisterData {
  name: string
  email: string
  password: string
  phone?: string
}

const AuthContext = createContext<AuthContextType | null>(null)

// Mock users for development fallback
const mockUsers: (User & { password: string })[] = [
  {
    id: 1,
    email: "admin@autotallerpro.com",
    password: "admin123",
    name: "Administrador",
    role: "admin",
    phone: "+1234567890",
    createdAt: "2024-01-01T00:00:00Z",
  },
  {
    id: 2,
    email: "cliente@example.com",
    password: "cliente123",
    name: "Juan Pérez",
    role: "client",
    phone: "+1234567891",
    createdAt: "2024-01-02T00:00:00Z",
  },
]

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    isLoading: true,
    isAuthenticated: false,
  })

  // Check for existing session on mount
  useEffect(() => {
    const checkAuth = () => {
      const savedUser = localStorage.getItem("autotaller-user")
      const savedToken = localStorage.getItem("autotaller-token")

      if (savedUser && savedToken) {
        try {
          const user = JSON.parse(savedUser)
          setState({
            user,
            isLoading: false,
            isAuthenticated: true,
          })
        } catch (error) {
          console.error("Error parsing saved user:", error)
          localStorage.removeItem("autotaller-user")
          localStorage.removeItem("autotaller-token")
          setState({
            user: null,
            isLoading: false,
            isAuthenticated: false,
          })
        }
      } else {
        setState({
          user: null,
          isLoading: false,
          isAuthenticated: false,
        })
      }
    }

    checkAuth()
  }, [])

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const strapiResult = await strapiService.login(email, password)

      if (strapiResult) {
        const user: User = {
          id: strapiResult.user.id,
          email: strapiResult.user.email,
          name: strapiResult.user.username,
          role: strapiResult.user.role,
          createdAt: new Date().toISOString(),
        }

        setState({
          user,
          isLoading: false,
          isAuthenticated: true,
        })

        localStorage.setItem("autotaller-user", JSON.stringify(user))
        localStorage.setItem("autotaller-token", strapiResult.jwt)

        return { success: true }
      }

      // Fallback to mock authentication
      const mockUser = mockUsers.find((u) => u.email === email && u.password === password)

      if (!mockUser) {
        return { success: false, error: "Credenciales inválidas" }
      }

      const { password: _, ...userWithoutPassword } = mockUser

      setState({
        user: userWithoutPassword,
        isLoading: false,
        isAuthenticated: true,
      })

      localStorage.setItem("autotaller-user", JSON.stringify(userWithoutPassword))

      return { success: true }
    } catch (error) {
      console.error("Login error:", error)
      return { success: false, error: "Error al iniciar sesión" }
    }
  }

  const register = async (data: RegisterData): Promise<{ success: boolean; error?: string }> => {
    try {
      const strapiResult = await strapiService.register(data.name, data.email, data.password)

      if (strapiResult) {
        const user: User = {
          id: strapiResult.user.id,
          email: strapiResult.user.email,
          name: strapiResult.user.username,
          role: strapiResult.user.role,
          phone: data.phone,
          createdAt: new Date().toISOString(),
        }

        setState({
          user,
          isLoading: false,
          isAuthenticated: true,
        })

        localStorage.setItem("autotaller-user", JSON.stringify(user))
        localStorage.setItem("autotaller-token", strapiResult.jwt)

        return { success: true }
      }

      // Fallback to mock registration
      const existingUser = mockUsers.find((u) => u.email === data.email)
      if (existingUser) {
        return { success: false, error: "El email ya está registrado" }
      }

      const newUser: User = {
        id: mockUsers.length + 1,
        email: data.email,
        name: data.name,
        role: "client",
        phone: data.phone,
        createdAt: new Date().toISOString(),
      }

      mockUsers.push({ ...newUser, password: data.password })

      setState({
        user: newUser,
        isLoading: false,
        isAuthenticated: true,
      })

      localStorage.setItem("autotaller-user", JSON.stringify(newUser))

      return { success: true }
    } catch (error) {
      console.error("Registration error:", error)
      return { success: false, error: "Error al registrar usuario" }
    }
  }

  const logout = () => {
    setState({
      user: null,
      isLoading: false,
      isAuthenticated: false,
    })
    localStorage.removeItem("autotaller-user")
    localStorage.removeItem("autotaller-token")
  }

  return <AuthContext.Provider value={{ state, login, register, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
