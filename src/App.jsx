
import React from "react"
import Header from "./components/Header"
import StatusBadge from "./components/StatusBadge"
import FeatureCard from "./components/FeatureCard"

export default function App() {
  return (
    <div className="min-h-screen bg-slate-100 p-4">
      <div className="max-w-5xl mx-auto space-y-6">
        
        <Header />

        <div className="flex justify-end">
          <StatusBadge />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <FeatureCard
            title="Offline Support"
            description="Access your notes even without an internet connection."
          />
          <FeatureCard
            title="Installable App"
            description="Install SmartNotes on your device like a native app."
          />
          <FeatureCard
            title="Responsive Design"
            description="Optimized for mobile, tablet, and desktop screens."
          />
        </div>

      </div>
    </div>
  )
}
