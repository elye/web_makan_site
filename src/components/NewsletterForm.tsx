'use client'

export function NewsletterForm() {
  return (
    <form
      className="flex gap-2 max-w-md mx-auto"
      onSubmit={(e) => e.preventDefault()}
    >
      <input
        type="email"
        placeholder="your@email.com"
        className="flex-1 px-4 py-3 rounded-full border border-gray-200 focus:outline-none focus:border-chili-400 text-sm"
      />
      <button type="submit" className="btn-primary whitespace-nowrap text-sm py-3">
        Subscribe lah!
      </button>
    </form>
  )
}
