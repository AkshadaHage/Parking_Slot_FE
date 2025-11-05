"use client"

import { Car, ParkingCircle, CheckCircle, XCircle, ArrowRight } from "lucide-react"
import { motion } from "framer-motion"

interface ParkingCardProps {
  id: string
  name: string
  availability: boolean
  onParkHere?: () => void
  onFreeUp?: () => void
  userRole: "Admin" | "User" | null
  isLoading?: boolean
}

export default function ParkingCard({
  id,
  name,
  availability,
  onParkHere,
  onFreeUp,
  userRole,
  isLoading = false,
}: ParkingCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group relative overflow-hidden rounded-2xl transition-all duration-300"
    >
      <div
        className={`bg-[hsl(var(--card-bg))] rounded-2xl p-6 border transition-all duration-300 ${
          availability
            ? "border-[hsl(var(--success))]/40 hover:border-[hsl(var(--success))]/60 hover:shadow-lg hover:shadow-[hsl(var(--success))]/10"
            : "border-[hsl(var(--card-border))] hover:border-[hsl(var(--primary-accent))]/40 hover:shadow-lg hover:shadow-[hsl(var(--primary-accent))]/10"
        }`}
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-3 flex-1">
            <div
              className={`p-3 rounded-lg ${
                availability ? "bg-[hsl(var(--success))]/20" : "bg-[hsl(var(--secondary-accent))]/20"
              }`}
            >
              <ParkingCircle
                className={`w-6 h-6 ${
                  availability ? "text-[hsl(var(--success))]" : "text-[hsl(var(--secondary-accent))]"
                }`}
              />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-[hsl(var(--foreground))]">{name}</h3>
              <p className="text-xs text-[hsl(var(--foreground))]/50 mt-1">ID: {id}</p>
            </div>
          </div>

          {/* Status Badge */}
          <motion.div
            animate={{ scale: availability ? [1, 1.1, 1] : 1 }}
            transition={{ duration: 2, repeat: availability ? Number.POSITIVE_INFINITY : 0 }}
          >
            {availability ? (
              <CheckCircle className="w-6 h-6 text-[hsl(var(--success))]" />
            ) : (
              <XCircle className="w-6 h-6 text-[hsl(var(--foreground))]/30" />
            )}
          </motion.div>
        </div>

        {/* Status Indicator */}
        <div className="flex items-center gap-2 mb-6">
          <div
            className={`h-2.5 w-2.5 rounded-full ${
              availability ? "bg-[hsl(var(--success))]" : "bg-[hsl(var(--foreground))]/20"
            }`}
          />
          <span
            className={`text-sm font-semibold ${
              availability ? "text-[hsl(var(--success))]" : "text-[hsl(var(--foreground))]/50"
            }`}
          >
            {availability ? "Available" : "Occupied"}
          </span>
        </div>

        {/* {!availability && (
          <div className="mb-6 opacity-40">
            <Car className="w-10 h-10 text-[hsl(var(--foreground))]" />
          </div>
        )} */}

        <div className="flex gap-3 ">
          {userRole === "User" && availability && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onParkHere}
              disabled={isLoading}
              className="flex-1 bg-[hsl(var(--primary-accent))] hover:bg-[hsl(var(--primary-accent))]/90 text-black font-bold py-3 rounded-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-[hsl(var(--primary-accent))]/30 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                  >
                    <ParkingCircle className="w-5 h-5" />
                  </motion.div>
                  Parking...
                </>
              ) : (
                <>
                  Park Here
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </motion.button>
          )}

          {userRole === "Admin" && !availability && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onFreeUp}
              disabled={isLoading}
              className="flex-1 bg-[hsl(var(--primary-accent))] hover:bg-[hsl(var(--primary-accent))]/90 text-black font-bold py-3 rounded-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-[hsl(var(--primary-accent))]/30 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                  >
                    <ParkingCircle className="w-5 h-5" />
                  </motion.div>
                  Freeing...
                </>
              ) : (
                <>
                  Free Up Slot
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </motion.button>
          )}

          {!availability && userRole === "User" && (
            <div className="flex-1 text-center py-3 bg-[hsl(var(--hover-bg))] text-[hsl(var(--foreground))]/60 rounded-lg font-semibold border border-[hsl(var(--card-border))]">
              Occupied
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
