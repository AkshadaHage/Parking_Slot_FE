"use client"

import type React from "react"

import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import axios from "axios"
import Toast from "../components/Toast"
import { Car } from "lucide-react"

const API_BASE_URL = "http://localhost:4000/api"

export default function Register() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [role, setRole] = useState<"Admin" | "User">("User")
  const [isLoading, setIsLoading] = useState(false)
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "warning" } | null>(null)
  const navigate = useNavigate()

  const validateForm = () => {
    if (!email.trim()) {
      setToast({ message: "Email is required", type: "error" })
      return false
    }
    if (password.length < 6) {
      setToast({ message: "Password must be at least 6 characters", type: "error" })
      return false
    }
    if (password !== confirmPassword) {
      setToast({ message: "Passwords do not match", type: "error" })
      return false
    }
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setToast(null)

    if (!validateForm()) return

    setIsLoading(true)

    try {
      await axios.post(`${API_BASE_URL}/auth/register`, {
        username: email,
        password,
        role: role.toLowerCase(),
      })

      setToast({ message: "Registration successful! Redirecting to login...", type: "success" })

      setTimeout(() => {
        navigate("/login")
      }, 2000)
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || "Registration failed. Please try again."
      setToast({ message: errorMessage, type: "error" })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    /* Dark theme register page with gradient background */
    <div className="min-h-screen bg-gradient-to-br from-[hsl(var(--background))] via-[hsl(var(--card-bg))] to-[hsl(var(--background))] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-[hsl(var(--card-bg))] rounded-2xl shadow-xl p-8 border-2 border-[hsl(var(--accent-cyan))]/20">
          <div className="flex justify-center mb-6">
            <div className="flex items-center gap-2">
              <Car className="w-8 h-8 text-[hsl(var(--accent-cyan))]" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-[hsl(var(--accent-cyan))] to-[hsl(var(--success))] bg-clip-text text-transparent">
                ParkSpace
              </h1>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-[hsl(var(--foreground))] mb-6 text-center">Create Account</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-[hsl(var(--foreground))] mb-2">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                disabled={isLoading}
                className="w-full px-4 py-2 bg-[hsl(var(--hover-bg))] border-2 border-[hsl(var(--card-border))] rounded-lg text-[hsl(var(--foreground))] placeholder-[hsl(var(--foreground))]/30 focus:outline-none focus:border-[hsl(var(--accent-cyan))] disabled:opacity-50"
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
                className="w-full px-4 py-2 bg-[hsl(var(--hover-bg))] border-2 border-[hsl(var(--card-border))] rounded-lg text-[hsl(var(--foreground))] placeholder-[hsl(var(--foreground))]/30 focus:outline-none focus:border-[hsl(var(--accent-cyan))] disabled:opacity-50"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[hsl(var(--foreground))] mb-2">Confirm Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                required
                disabled={isLoading}
                className="w-full px-4 py-2 bg-[hsl(var(--hover-bg))] border-2 border-[hsl(var(--card-border))] rounded-lg text-[hsl(var(--foreground))] placeholder-[hsl(var(--foreground))]/30 focus:outline-none focus:border-[hsl(var(--accent-cyan))] disabled:opacity-50"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[hsl(var(--foreground))] mb-2">Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as "Admin" | "User")}
                disabled={isLoading}
                className="w-full px-4 py-2 bg-[hsl(var(--hover-bg))] border-2 border-[hsl(var(--card-border))] rounded-lg text-[hsl(var(--foreground))] focus:outline-none focus:border-[hsl(var(--accent-cyan))] disabled:opacity-50 cursor-pointer"
              >
                <option value="User">User</option>
                <option value="Admin">Admin</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={isLoading}
            className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed py-3 font-bold text-base cursor-pointer"
            >
              {isLoading ? "Creating Account..." : "Sign Up"}
            </button>
          </form>

          <p className="text-center text-[hsl(var(--foreground))]/60 mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-[hsl(var(--accent-cyan))] font-semibold hover:underline">
              Login here
            </Link>
          </p>
        </div>
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  )
}
