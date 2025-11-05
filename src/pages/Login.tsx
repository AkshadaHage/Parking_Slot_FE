"use client"

import type React from "react"

import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import axios from "axios"
import Toast from "../components/Toast"
import { Car } from "lucide-react"

const API_BASE_URL = "http://localhost:4000/api"

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "warning" } | null>(null)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setToast(null)

    try {
      const response = await axios.post(`${API_BASE_URL}/auth/login`, {
        username: email,
        password,
      })

      const { token, role } = response.data

      login(token, role)
      setToast({ message: "Login successful!", type: "success" })

      setTimeout(() => {
        navigate("/dashboard")
      }, 500)
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || "Invalid email or password"
      setToast({ message: errorMessage, type: "error" })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[hsl(var(--background))] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-[hsl(var(--card-bg))] rounded-2xl shadow-2xl p-8 border border-[hsl(var(--card-border))]">
          {/* Header */}
          <div className="flex justify-center mb-8">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-[hsl(var(--primary-accent))]">
                <Car className="w-5 h-5 text-black" />
              </div>
              <h1 className="text-2xl font-bold text-[hsl(var(--foreground))]">ParkSpace</h1>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-[hsl(var(--foreground))] mb-2 text-center">Welcome Back</h2>
          <p className="text-center text-[hsl(var(--foreground))]/60 mb-8 text-base">Sign in to your account</p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-[hsl(var(--foreground))] mb-2">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                required
                disabled={isLoading}
                className="w-full px-4 py-3 bg-[hsl(var(--hover-bg))] border border-[hsl(var(--card-border))] rounded-lg text-[hsl(var(--foreground))] placeholder-[hsl(var(--foreground))]/40 focus:outline-none focus:border-[hsl(var(--primary-accent))] focus:ring-2 focus:ring-[hsl(var(--primary-accent))]/30 transition-all disabled:opacity-50"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[hsl(var(--foreground))] mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                disabled={isLoading}
                className="w-full px-4 py-3 bg-[hsl(var(--hover-bg))] border border-[hsl(var(--card-border))] rounded-lg text-[hsl(var(--foreground))] placeholder-[hsl(var(--foreground))]/40 focus:outline-none focus:border-[hsl(var(--primary-accent))] focus:ring-2 focus:ring-[hsl(var(--primary-accent))]/30 transition-all disabled:opacity-50"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed py-3 font-bold text-base cursor-pointer"
            >
              {isLoading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          <p className="text-center text-[hsl(var(--foreground))]/60 mt-8 text-sm">
            Don't have an account?{" "}
            <Link to="/register" className="text-[hsl(var(--primary-accent))] font-semibold hover:underline cursor-pointer">
              Create one
            </Link>
          </p>
        </div>
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  )
}
