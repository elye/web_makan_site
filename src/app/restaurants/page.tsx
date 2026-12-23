'use client'

import { useState, useMemo } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { restaurants, suburbLabels, priceRangeLabel, type Suburb, type PriceRange } from '@/data/restaurants'
import { RestaurantCard } from '@/components/RestaurantCard'
import { SlidersHorizontal, X, MapPin, List, Map } from 'lucide-react'

const FullMap = dynamic(
  () => import('@/components/map/FullMap').then(m => m.FullMap),
  {
    ssr: false,
    loading: () => (
      <div className="flex-1 flex items-center justify-center bg-gray-50 min-h-[500px]">
        <div className="text-center">
          <div className="text-4xl mb-3 animate-pulse">🗺️</div>
          <p className="text-gray-500 text-sm">Loading map…</p>
        </div>
      </div>
    ),
  }
)

type ViewMode = 'list' | 'map'

export default function RestaurantsPage() {
  const [view, setView] = useState<ViewMode>('list')
  const [selectedSuburb, setSelectedSuburb] = useState<Suburb | 'all'>('all')
  const [selectedPrice, setSelectedPrice] = useState<PriceRange | 'all'>('all')
  const [halalOnly, setHalalOnly] = useState(false)
  const [vegOnly, setVegOnly] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const suburbs = Object.keys(suburbLabels) as Suburb[]
  const prices: PriceRange[] = ['$', '$$', '$$$']

  const filtered = useMemo(() => {
    return restaurants.filter(r => {
      if (selectedSuburb !== 'all' && r.suburb !== selectedSuburb) return false
      if (selectedPrice !== 'all' && r.priceRange !== selectedPrice) return false
      if (halalOnly && !r.isHalal) return false
      if (vegOnly && !r.hasVegetarianOptions) return false
      if (searchQuery) {
        const q = searchQuery.toLowerCase()
        if (
          !r.name.toLowerCase().includes(q) &&
          !r.address.toLowerCase().includes(q) &&
          !r.description.toLowerCase().includes(q) &&
          !r.tags.some(t => t.includes(q))
        ) return false
      }
      return true
    })
  }, [selectedSuburb, selectedPrice, halalOnly, vegOnly, searchQuery])

  const hasActiveFilters = selectedSuburb !== 'all' || selectedPrice !== 'all' || halalOnly || vegOnly || searchQuery

  const clearFilters = () => {
    setSelectedSuburb('all')
    setSelectedPrice('all')
    setHalalOnly(false)
    setVegOnly(false)
    setSearchQuery('')
  }

  return (
    <div className="pt-20 pb-16 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-b from-kopi to-kopi/90 text-white py-14 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-black mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
            Malaysian Restaurants
          </h1>
          <p className="text-white/70 text-lg">
            {restaurants.length} spots across Melbourne — find your nearest one lah
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-8">
        {/* Search + filter + view toggle row */}
        <div className="flex gap-3 mb-6 flex-wrap">
          <input
            type="text"
            placeholder="Search restaurants..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="flex-1 min-w-48 px-5 py-3 rounded-full border-2 border-gray-200 focus:border-chili-400 focus:outline-none text-sm bg-white"
          />
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-5 py-3 rounded-full font-semibold text-sm transition-all border-2 ${
              showFilters || hasActiveFilters
                ? 'bg-chili-600 text-white border-chili-600'
                : 'bg-white text-kopi border-gray-200 hover:border-chili-300'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters {hasActiveFilters && '•'}
          </button>
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-1 px-4 py-3 rounded-full text-sm text-chili-600 hover:bg-chili-50 transition-colors border-2 border-chili-100"
            >
              <X className="w-4 h-4" />
              Clear
            </button>
          )}

          {/* View toggle */}
          <div className="flex rounded-full border-2 border-gray-200 overflow-hidden bg-white ml-auto">
            <button
              onClick={() => setView('list')}
              className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold transition-colors ${
                view === 'list' ? 'bg-kopi text-white' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <List className="w-4 h-4" /> List
            </button>
            <button
              onClick={() => setView('map')}
              className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold transition-colors ${
                view === 'map' ? 'bg-kopi text-white' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Map className="w-4 h-4" /> Map
            </button>
          </div>
        </div>

        {/* Filter panel */}
        {showFilters && (
          <div className="bg-white rounded-2xl p-6 shadow-md mb-6 border border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-semibold text-kopi mb-3">📍 Suburb</label>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setSelectedSuburb('all')}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${selectedSuburb === 'all' ? 'bg-chili-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                  >
                    All Suburbs
                  </button>
                  {suburbs.map(s => (
                    <button key={s} onClick={() => setSelectedSuburb(s)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${selectedSuburb === s ? 'bg-chili-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                    >
                      {suburbLabels[s]}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-kopi mb-3">💰 Budget</label>
                <div className="flex gap-2">
                  <button onClick={() => setSelectedPrice('all')}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${selectedPrice === 'all' ? 'bg-chili-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                  >
                    Any
                  </button>
                  {prices.map(p => (
                    <button key={p} onClick={() => setSelectedPrice(p)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${selectedPrice === p ? 'bg-chili-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-kopi mb-3">🥗 Dietary</label>
                <div className="flex flex-col gap-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={halalOnly} onChange={e => setHalalOnly(e.target.checked)} className="w-4 h-4 accent-chili-600" />
                    <span className="text-sm text-gray-700">✓ Halal certified only</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={vegOnly} onChange={e => setVegOnly(e.target.checked)} className="w-4 h-4 accent-chili-600" />
                    <span className="text-sm text-gray-700">🥬 Has vegetarian options</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Suburb quick filters (list view only) */}
        {view === 'list' && (
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2 mb-6">
            <button
              onClick={() => setSelectedSuburb('all')}
              className={`flex-shrink-0 flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedSuburb === 'all' ? 'bg-chili-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              <MapPin className="w-3 h-3" /> All Melbourne
            </button>
            {suburbs.filter(s => restaurants.some(r => r.suburb === s)).map(s => (
              <button key={s} onClick={() => setSelectedSuburb(s)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedSuburb === s ? 'bg-chili-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {suburbLabels[s]}
              </button>
            ))}
          </div>
        )}

        {/* Count + map CTA */}
        <div className="text-sm text-gray-500 mb-5 flex items-center justify-between">
          <span>
            Showing <span className="font-semibold text-kopi">{filtered.length}</span> restaurant{filtered.length !== 1 ? 's' : ''}
            {hasActiveFilters && <span className="text-chili-500"> (filtered)</span>}
          </span>
          {view === 'list' && (
            <Link href="/map" className="flex items-center gap-1 text-chili-600 hover:text-chili-700 font-medium text-xs">
              <Map className="w-3.5 h-3.5" /> Open full map
            </Link>
          )}
        </div>

        {/* Map view */}
        {view === 'map' && (
          <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-md" style={{ height: '620px', display: 'flex', flexDirection: 'column' }}>
            <FullMap restaurants={filtered} />
          </div>
        )}

        {/* List view */}
        {view === 'list' && (
          <>
            {filtered.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map(r => (
                  <RestaurantCard key={r.id} restaurant={r} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="text-5xl mb-4">🗺️</div>
                <h3 className="text-xl font-bold text-kopi mb-2">No restaurants found lah</h3>
                <p className="text-gray-500 mb-4">Try adjusting your filters, can?</p>
                <button onClick={clearFilters} className="btn-primary">Clear all filters</button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
