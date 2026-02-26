import React from 'react'

export default function ErrorMessage({ message }) {
  return (
    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
      <div className="flex-shrink-0 text-red-600 text-xl">⚠️</div>
      <div>
        <p className="font-semibold text-red-800">Error</p>
        <p className="text-red-700 text-sm mt-1">{message}</p>
      </div>
    </div>
  )
}