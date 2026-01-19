
import React from "react"

export default function NoteCard({ title }) {
  return (
    <div className="bg-white rounded-xl shadow p-4 text-center">
      <h2 className="font-semibold text-lg">{title}</h2>
      <p className="text-gray-600 mt-2">
        This note works even without internet.
      </p>
    </div>
  )
}
