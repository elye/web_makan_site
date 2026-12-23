'use client'

import { Clock } from 'lucide-react'

export function NewsletterForm() {
  return (
    <div className="max-w-md mx-auto">
      <div className="flex gap-2 opacity-50 pointer-events-none select-none" aria-disabled="true">
        <input
          type="email"
          placeholder="your@email.com"
          disabled
          className="flex-1 px-4 py-3 rounded-full border border-gray-200 text-sm bg-gray-50 cursor-not-allowed"
        />
        <button
          type="button"
          disabled
          className="btn-primary whitespace-nowrap text-sm py-3 cursor-not-allowed"
        >
          Subscribe lah!
        </button>
      </div>
      <p className="flex items-center justify-center gap-1.5 text-xs text-amber-600 bg-amber-50 border border-amber-200 rounded-full px-4 py-2 mt-3 font-medium">
        <Clock className="w-3.5 h-3.5" />
        Coming soon — not available yet lah!
      </p>
    </div>
  )
}
