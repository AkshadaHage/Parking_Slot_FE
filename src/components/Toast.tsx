"use client"

import { useEffect } from "react"
import { CheckCircle, AlertCircle, XCircle } from "lucide-react"

interface ToastProps {
  message: string
  type: "success" | "error" | "warning"
  onClose: () => void
  duration?: number
}

export default function Toast({ message, type, onClose, duration = 3000 }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, duration)
    return () => clearTimeout(timer)
  }, [onClose, duration])

  const bgColor = {
    success: "bg-green-100 border-green-400",
    error: "bg-red-100 border-red-400",
    warning: "bg-yellow-100 border-yellow-400",
  }[type]

  const textColor = {
    success: "text-green-700",
    error: "text-red-700",
    warning: "text-yellow-700",
  }[type]

  const Icon = {
    success: CheckCircle,
    error: XCircle,
    warning: AlertCircle,
  }[type]

  return (
    <div
      className={`fixed bottom-4 right-4 flex items-center gap-3 px-4 py-3 rounded-lg border-2 ${bgColor} ${textColor} shadow-lg z-50 animate-slide-up`}
    >
      <Icon className="w-5 h-5" />
      <span className="font-medium">{message}</span>
    </div>
  )
}
