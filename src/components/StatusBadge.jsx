import React, { useEffect, useState } from "react"

export default function StatusBadge() {
  const [online, setOnline] = useState(navigator.onLine)

  useEffect(() => {
    const updateStatus = () => setOnline(navigator.onLine)
    window.addEventListener("online", updateStatus)
    window.addEventListener("offline", updateStatus)
    return () => {
      window.removeEventListener("online", updateStatus)
      window.removeEventListener("offline", updateStatus)
    }
  }, [])

  return (
    <span
      className={`px-3 py-1 rounded-full text-sm font-medium ${
        online
          ? "bg-green-100 text-green-700"
          : "bg-red-100 text-red-700"
      }`}
    >
      {online ? "Online" : "Offline"}
    </span>
  )
}
