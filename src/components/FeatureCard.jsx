import React from "react"

export default function FeatureCard({ title, description }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">
      <h2 className="font-semibold text-lg mb-2">{title}</h2>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  )
}
