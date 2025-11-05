"use client"

import { useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { LogOut, Car, User2Icon } from "lucide-react"

export default function Navbar() {
  const { role, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate("/login")
  }

  return (
    <nav className="sticky top-0 z-50 bg-[hsl(var(--card-bg))]/95 border-b border-[hsl(var(--card-border))] backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-[hsl(var(--primary-accent))]">
              <Car className="w-5 h-5 text-black font-bold" />
            </div>
            <h1 className="text-xl font-bold text-[hsl(var(--foreground))]">ParkSpace</h1>
          </div>

          {/* Right section */}
          <div className="flex items-center gap-4">
            <span className="px-3 py-2 text-sm font-semibold text-[hsl(var(--foreground))] flex items-center gap-2 bg-[hsl(var(--hover-bg))] rounded-lg border border-[hsl(var(--card-border))]">
              {role}
              <User2Icon className="w-4 h-4 text-[hsl(var(--primary-accent))]" />
            </span>
            <button onClick={handleLogout} className="btn-primary text-sm py-2 px-4 cursor-pointer">
              <LogOut className="w-4 h-4 inline mr-2" />
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
