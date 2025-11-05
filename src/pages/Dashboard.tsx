"use client"

import { useState, useEffect } from "react"
import { useAuth } from "../context/AuthContext"
import axios from "axios"
import ParkingCard from "../components/ParkingCard"
import AddParkingModal from "../components/AddParkingModal"
import Toast from "../components/Toast"
import { Plus, RefreshCw, AlertCircle, TrendingUp, ParkingCircle } from "lucide-react"

const API_BASE_URL = "http://localhost:4000/api"

interface ParkingSlot {
  id: string
  name: string
  availability: boolean
}

export default function Dashboard() {
  const { token, role } = useAuth()
  const [slots, setSlots] = useState<ParkingSlot[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "warning" } | null>(null)
  const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>({})

  const fetchSlots = async () => {
    setIsLoading(true)
    try {
      const response = await axios.get(`${API_BASE_URL}/parking`)
      setSlots(response.data)
    } catch (error: any) {
      setToast({
        message: error.response?.data?.message || "Failed to load parking slots",
        type: "error",
      })
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchSlots()
  }, [])

  const handleParkHere = async (slotId: string) => {
    setLoadingStates((prev) => ({ ...prev, [slotId]: true }))
    try {
      await axios.put(
        `${API_BASE_URL}/parking/${slotId}`,
        { availability: false },
        { headers: { Authorization: `Bearer ${token}` } },
      )
      setToast({ message: "You parked successfully!", type: "success" })
      await fetchSlots()
    } catch (error: any) {
      setToast({
        message: error.response?.data?.message || "Failed to park",
        type: "error",
      })
    } finally {
      setLoadingStates((prev) => ({ ...prev, [slotId]: false }))
    }
  }

  const handleFreeUp = async (slotId: string) => {
    setLoadingStates((prev) => ({ ...prev, [slotId]: true }))
    try {
      await axios.put(
        `${API_BASE_URL}/parking/${slotId}`,
        { availability: true },
        { headers: { Authorization: `Bearer ${token}` } },
      )
      setToast({ message: "Slot freed up successfully!", type: "success" })
      await fetchSlots()
    } catch (error: any) {
      setToast({
        message: error.response?.data?.message || "Failed to free up slot",
        type: "error",
      })
    } finally {
      setLoadingStates((prev) => ({ ...prev, [slotId]: false }))
    }
  }

  const handleAddSlot = async (name: string, availability: boolean) => {
    try {
      await axios.post(
        `${API_BASE_URL}/parking`,
        { name, availability },
        { headers: { Authorization: `Bearer ${token}` } },
      )
      setToast({ message: "Parking slot added successfully!", type: "success" })
      await fetchSlots()
    } catch (error: any) {
      throw new Error(error.response?.data?.message || "Failed to add parking slot")
    }
  }

  const availableCount = slots.filter((s) => s.availability).length
  const occupiedCount = slots.length - availableCount
  const occupancyRate = slots.length > 0 ? Math.round((occupiedCount / slots.length) * 100) : 0

  return (
    <main className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
      {/* Page header */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-[hsl(var(--foreground))] mb-3">Parking Dashboard</h1>
        <p className="text-[hsl(var(--foreground))]/60 text-lg">Real-time parking space management</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {/* Total Slots */}
        <div className="bg-[hsl(var(--card-bg))] rounded-2xl p-6 border border-[hsl(var(--card-border))] hover:border-[hsl(var(--primary-accent))]/50 transition-all hover:shadow-lg hover:shadow-[hsl(var(--primary-accent))]/10">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-medium text-[hsl(var(--foreground))]/60">Total Slots</p>
            <div className="p-3 rounded-lg bg-[hsl(var(--secondary-accent))]/20">
              <ParkingCircle className="w-6 h-6 text-[hsl(var(--secondary-accent))]" />
            </div>
          </div>
          <div className="text-3xl font-bold text-[hsl(var(--foreground))]">{slots.length}</div>
        </div>

        {/* Available */}
        <div className="bg-[hsl(var(--card-bg))] rounded-2xl p-6 border border-[hsl(var(--card-border))] hover:border-[hsl(var(--success))]/50 transition-all hover:shadow-lg hover:shadow-[hsl(var(--success))]/10">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-medium text-[hsl(var(--foreground))]/60">Available</p>
            <div className="p-3 rounded-lg bg-[hsl(var(--success))]/20">
              <ParkingCircle className="w-6 h-6 text-[hsl(var(--success))]" />
            </div>
          </div>
          <div className="text-3xl font-bold text-[hsl(var(--success))]">{availableCount}</div>
        </div>

        {/* Occupied */}
        <div className="bg-[hsl(var(--card-bg))] rounded-2xl p-6 border border-[hsl(var(--card-border))] hover:border-[hsl(var(--error))]/50 transition-all hover:shadow-lg hover:shadow-[hsl(var(--error))]/10">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-medium text-[hsl(var(--foreground))]/60">Occupied</p>
            <div className="p-3 rounded-lg bg-[hsl(var(--error))]/20">
              <ParkingCircle className="w-6 h-6 text-[hsl(var(--error))]" />
            </div>
          </div>
          <div className="text-3xl font-bold text-[hsl(var(--error))]">{occupiedCount}</div>
        </div>

        {/* Occupancy Rate */}
        <div className="bg-[hsl(var(--card-bg))] rounded-2xl p-6 border border-[hsl(var(--card-border))] hover:border-[hsl(var(--primary-accent))]/50 transition-all hover:shadow-lg hover:shadow-[hsl(var(--primary-accent))]/10">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-medium text-[hsl(var(--foreground))]/60">Occupancy</p>
            <div className="p-3 rounded-lg bg-[hsl(var(--primary-accent))]/20">
              <TrendingUp className="w-6 h-6 text-[hsl(var(--primary-accent))]" />
            </div>
          </div>
          <div className="text-3xl font-bold text-[hsl(var(--primary-accent))]">{occupancyRate}%</div>
        </div>
      </div>

      {/* Actions Bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-10">
        <button
          onClick={fetchSlots}
          disabled={isLoading}
          className="flex items-center justify-center gap-2 px-5 py-3 border-2 border-[hsl(var(--primary-accent))] text-[hsl(var(--primary-accent))] rounded-lg hover:bg-[hsl(var(--primary-accent))]/10 font-semibold transition-all disabled:opacity-50"
        >
          <RefreshCw className={`w-5 h-5 ${isLoading ? "animate-spin" : ""}`} />
          Refresh
        </button>

        {role === "Admin" && (
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center gap-2 btn-primary ml-auto py-3 px-5 cursor-pointer"
          >
            <Plus className="w-5 h-5" />
            Add New Slot
          </button>
        )}
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="animate-spin mb-4">
            <RefreshCw className="w-12 h-12 text-[hsl(var(--primary-accent))]" />
          </div>
          <p className="text-[hsl(var(--foreground))]/60 font-medium text-lg">Loading parking slots...</p>
        </div>
      ) : slots.length === 0 ? (
        <div className="bg-[hsl(var(--hover-bg))] rounded-2xl p-16 border border-[hsl(var(--card-border))] text-center">
          <AlertCircle className="w-14 h-14 text-[hsl(var(--foreground))]/30 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-[hsl(var(--foreground))] mb-2">No Parking Slots</h3>
          <p className="text-[hsl(var(--foreground))]/60 text-base mb-6">
            {role === "Admin"
              ? "Add your first parking slot to get started!"
              : "No parking slots available at the moment."}
          </p>
          {role === "Admin" && (
            <button onClick={() => setIsModalOpen(true)} className="btn-primary">
              Add First Slot
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {slots.map((slot) => (
            <ParkingCard
              key={slot.id}
              id={slot.id}
              name={slot.name}
              availability={slot.availability}
              onParkHere={() => handleParkHere(slot.id)}
              onFreeUp={() => handleFreeUp(slot.id)}
              userRole={role}
              isLoading={loadingStates[slot.id] || false}
            />
          ))}
        </div>
      )}

      <AddParkingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddSlot}
        isLoading={isLoading}
      />

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </main>
  )
}
