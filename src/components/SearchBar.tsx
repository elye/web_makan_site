'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Search } from 'lucide-react'
import { dishes } from '@/data/dishes'
import { restaurants } from '@/data/restaurants'

interface Suggestion {
  label: string
  sublabel?: string
  href: string
  type: 'dish' | 'restaurant'
}

function buildSuggestions(query: string): Suggestion[] {
  if (!query || query.trim().length < 1) return []
  const q = query.toLowerCase()

  const dishResults: Suggestion[] = dishes
    .filter(d => {
      const names = [d.name, d.malayName, ...(d.alternateNames ?? [])].filter(Boolean) as string[]
      return names.some(n => n.toLowerCase().includes(q)) || d.tags.some(t => t.includes(q))
    })
    .slice(0, 5)
    .map(d => ({
      label: d.name,
      sublabel: d.malayName && d.malayName !== d.name ? d.malayName : d.tagline.slice(0, 50) + '…',
      href: `/dishes/${d.id}`,
      type: 'dish' as const,
    }))

  const restResults: Suggestion[] = restaurants
    .filter(r =>
      r.name.toLowerCase().includes(q) ||
      r.suburb.includes(q) ||
      r.tags.some(t => t.includes(q))
    )
    .slice(0, 3)
    .map(r => ({
      label: r.name,
      sublabel: r.suburb.replace(/-/g, ' '),
      href: `/restaurants/${r.id}`,
      type: 'restaurant' as const,
    }))

  return [...dishResults, ...restResults]
}

interface SearchBarProps {
  placeholder?: string
  initialValue?: string
}

export function SearchBar({ placeholder = 'Search...', initialValue = '' }: SearchBarProps) {
  const [query, setQuery] = useState(initialValue)
  const [suggestions, setSuggestions] = useState<Suggestion[]>([])
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const router = useRouter()
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setSuggestions(buildSuggestions(query))
    setActiveIndex(-1)
  }, [query])

  // Close on outside click
  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setOpen(false)
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!open || suggestions.length === 0) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex(i => Math.min(i + 1, suggestions.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex(i => Math.max(i - 1, -1))
    } else if (e.key === 'Enter' && activeIndex >= 0) {
      e.preventDefault()
      setOpen(false)
      router.push(suggestions[activeIndex].href)
    } else if (e.key === 'Escape') {
      setOpen(false)
    }
  }

  const handleSuggestionClick = (s: Suggestion) => {
    setOpen(false)
    setQuery(s.label)
    router.push(s.href)
  }

  const showDropdown = open && suggestions.length > 0

  return (
    <div ref={containerRef} className="relative group">
      <form onSubmit={handleSubmit}>
        <div className="relative flex items-center">
          <Search className="absolute left-4 w-5 h-5 text-gray-400 group-focus-within:text-chili-500 transition-colors z-10" />
          <input
            type="text"
            value={query}
            onChange={e => { setQuery(e.target.value); setOpen(true) }}
            onFocus={() => setOpen(true)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            autoComplete="off"
            className="w-full pl-12 pr-28 py-4 rounded-full bg-white/90 backdrop-blur-sm border-2 border-transparent focus:border-chili-400 focus:outline-none text-kopi placeholder-gray-400 shadow-lg text-sm transition-all duration-200"
          />
          <button
            type="submit"
            className="absolute right-2 bg-chili-600 hover:bg-chili-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-colors shadow-sm"
          >
            Search
          </button>
        </div>
      </form>

      {/* Dropdown */}
      {showDropdown && (
        <div className="absolute top-full mt-2 left-0 right-0 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50">
          {/* Group: dishes */}
          {suggestions.some(s => s.type === 'dish') && (
            <>
              <div className="px-4 pt-3 pb-1 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                🍜 Dishes
              </div>
              {suggestions.filter(s => s.type === 'dish').map((s, i) => {
                const globalIdx = suggestions.indexOf(s)
                return (
                  <button
                    key={s.href}
                    type="button"
                    onMouseDown={() => handleSuggestionClick(s)}
                    className={`w-full text-left px-4 py-2.5 flex items-start gap-3 transition-colors ${
                      activeIndex === globalIdx ? 'bg-chili-50' : 'hover:bg-gray-50'
                    }`}
                  >
                    <span className="text-base mt-0.5">🍽️</span>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-kopi truncate">{s.label}</div>
                      {s.sublabel && (
                        <div className="text-xs text-gray-400 truncate">{s.sublabel}</div>
                      )}
                    </div>
                  </button>
                )
              })}
            </>
          )}

          {/* Group: restaurants */}
          {suggestions.some(s => s.type === 'restaurant') && (
            <>
              <div className="px-4 pt-3 pb-1 text-xs font-semibold text-gray-400 uppercase tracking-wider border-t border-gray-50">
                🏠 Restaurants
              </div>
              {suggestions.filter(s => s.type === 'restaurant').map((s) => {
                const globalIdx = suggestions.indexOf(s)
                return (
                  <button
                    key={s.href}
                    type="button"
                    onMouseDown={() => handleSuggestionClick(s)}
                    className={`w-full text-left px-4 py-2.5 flex items-start gap-3 transition-colors ${
                      activeIndex === globalIdx ? 'bg-chili-50' : 'hover:bg-gray-50'
                    }`}
                  >
                    <span className="text-base mt-0.5">📍</span>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-kopi truncate">{s.label}</div>
                      {s.sublabel && (
                        <div className="text-xs text-gray-400 truncate capitalize">{s.sublabel}</div>
                      )}
                    </div>
                  </button>
                )
              })}
            </>
          )}

          {/* Footer hint */}
          <div className="px-4 py-2.5 border-t border-gray-100 text-xs text-gray-400 flex items-center justify-between">
            <span>Press Enter to search all results</span>
            <span>↑↓ to navigate</span>
          </div>
        </div>
      )}
    </div>
  )
}
