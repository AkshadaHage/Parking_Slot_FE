"use client"

import type React from "react"

import { useState } from "react"
import { X } from "lucide-react"

interface AddParkingModalProps {
  isOpen: boolean
  onClose: () => void
  onAdd: (name: string, availability: boolean) => Promise<void>
  isLoading?: boolean
}

export default function AddParkingModal({ isOpen, onClose, onAdd, isLoading = false }: AddParkingModalProps) {
  const [name, setName] = useState("")
  const [availability, setAvailability] = useState(true)
  const [error, setError] = useState("")

  if (!isOpen) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!name.trim()) {
      setError("Parking slot name is required")
      return
    }

    try {
      await onAdd(name, availability)
      setName("")
      setAvailability(true)
      onClose()
    } catch (err: any) {
      setError(err.message || "Failed to add parking slot")
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-[hsl(var(--card-bg))] rounded-2xl shadow-2xl max-w-md w-full border border-[hsl(var(--card-border))]">
        <div className="flex justify-between items-center p-6 border-b border-[hsl(var(--card-border))]">
          <h2 className="text-lg font-bold text-[hsl(var(--foreground))]">Add New Parking Slot</h2>
          <button
            onClick={onClose}
            disabled={isLoading}
            className="text-[hsl(var(--foreground))]/50 hover:text-[hsl(var(--foreground))] disabled:opacity-50 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {error && (
            <div className="p-3 bg-[hsl(var(--error))]/15 border border-[hsl(var(--error))]/30 text-[hsl(var(--error))] rounded-lg text-sm font-medium">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-[hsl(var(--foreground))] mb-2">Slot Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., A1, B2, Premium"
              className="w-full px-4 py-3 bg-[hsl(var(--hover-bg))] border border-[hsl(var(--card-border))] rounded-lg text-[hsl(var(--foreground))] placeholder-[hsl(var(--foreground))]/40 focus:outline-none focus:border-[hsl(var(--primary-accent))] focus:ring-2 focus:ring-[hsl(var(--primary-accent))]/30 transition-all disabled:opacity-50"
              disabled={isLoading}
            />
          </div>

          <div className="flex items-center gap-3 p-4 bg-[hsl(var(--hover-bg))] rounded-lg border border-[hsl(var(--card-border))]">
            <input
              type="checkbox"
              id="availability"
              checked={availability}
              onChange={(e) => setAvailability(e.target.checked)}
              disabled={isLoading}
              className="w-4 h-4 rounded cursor-pointer accent-[hsl(var(--primary-accent))]"
            />
            <label htmlFor="availability" className="cursor-pointer text-sm font-medium text-[hsl(var(--foreground))]">
              Mark as Available
            </label>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className="flex-1 px-4 py-3 border border-[hsl(var(--card-border))] text-[hsl(var(--foreground))] rounded-lg font-semibold hover:bg-[hsl(var(--hover-bg))] transition-all disabled:opacity-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed font-semibold cursor-pointer"
            >
              {isLoading ? "Adding..." : "Add Slot"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
