'use client'

import { useState, useMemo } from 'react'
import { dishes, categoryLabels, categoryEmoji, type Category, type Dietary, type SpiceLevel } from '@/data/dishes'
import { restaurants } from '@/data/restaurants'
import { DishCard } from '@/components/DishCard'
import { SlidersHorizontal, X } from 'lucide-react'

const spiceLevelLabels: Record<number, string> = {
  1: '1 — Mild',
  2: '2 — Medium',
  3: '3 — Spicy',
  4: '4 — Very Spicy',
  5: '5 — Fire!',
}

export default function DishesPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all')
  const [selectedDietary, setSelectedDietary] = useState<Dietary | 'all'>('all')
  const [maxSpice, setMaxSpice] = useState<number>(5)
  const [showFilters, setShowFilters] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const categories = Object.keys(categoryLabels) as Category[]

  const restaurantCountMap = useMemo(() => {
    const map: Record<string, number> = {}
    dishes.forEach(dish => {
      map[dish.id] = restaurants.filter(r => r.dishIds.includes(dish.id)).length
    })
    return map
  }, [])

  const filtered = useMemo(() => {
    return dishes.filter(dish => {
      if (selectedCategory !== 'all' && dish.category !== selectedCategory) return false
      if (selectedDietary !== 'all' && !dish.dietary.includes(selectedDietary)) return false
      if (dish.spiceLevel > maxSpice) return false
      if (searchQuery) {
        const q = searchQuery.toLowerCase()
        if (!dish.name.toLowerCase().includes(q) && !dish.description.toLowerCase().includes(q) && !dish.tags.some(t => t.includes(q))) return false
      }
      return true
    })
  }, [selectedCategory, selectedDietary, maxSpice, searchQuery])

  const hasActiveFilters = selectedCategory !== 'all' || selectedDietary !== 'all' || maxSpice < 5 || searchQuery

  const clearFilters = () => {
    setSelectedCategory('all')
    setSelectedDietary('all')
    setMaxSpice(5)
    setSearchQuery('')
  }

  return (
    <div className="pt-20 pb-16 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-b from-kopi to-kopi/90 text-white py-14 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-black mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
            Malaysian Dishes
          </h1>
          <p className="text-white/70 text-lg">
            {dishes.length} dishes waiting for you, don't be shy
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-8">
        {/* Search + filter toggle */}
        <div className="flex gap-3 mb-6">
          <input
            type="text"
            placeholder="Search dishes..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="flex-1 px-5 py-3 rounded-full border-2 border-gray-200 focus:border-chili-400 focus:outline-none text-sm bg-white"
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
        </div>

        {/* Filter panel */}
        {showFilters && (
          <div className="bg-white rounded-2xl p-6 shadow-md mb-6 border border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Category */}
              <div>
                <label className="block text-sm font-semibold text-kopi mb-3">Category</label>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setSelectedCategory('all')}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      selectedCategory === 'all' ? 'bg-chili-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    All
                  </button>
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                        selectedCategory === cat ? 'bg-chili-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {categoryEmoji[cat]} {categoryLabels[cat]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dietary */}
              <div>
                <label className="block text-sm font-semibold text-kopi mb-3">Dietary</label>
                <div className="flex flex-wrap gap-2">
                  {(['all', 'halal', 'vegetarian', 'vegan'] as const).map(d => (
                    <button
                      key={d}
                      onClick={() => setSelectedDietary(d as Dietary | 'all')}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                        selectedDietary === d ? 'bg-chili-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {d === 'all' ? 'All' : d === 'halal' ? '✓ Halal' : d === 'vegetarian' ? '🥬 Vegetarian' : '🌱 Vegan'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Spice level */}
              <div>
                <label className="block text-sm font-semibold text-kopi mb-3">
                  Max Spice: {spiceLevelLabels[maxSpice]}
                </label>
                <input
                  type="range"
                  min={1}
                  max={5}
                  value={maxSpice}
                  onChange={e => setMaxSpice(Number(e.target.value))}
                  className="w-full accent-chili-600"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>Mild</span>
                  <span>🔥 Fire!</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Category quick filters */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2 mb-6">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedCategory === 'all' ? 'bg-chili-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            All Dishes
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === cat ? 'bg-chili-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {categoryEmoji[cat]} {categoryLabels[cat]}
            </button>
          ))}
        </div>

        {/* Results count */}
        <div className="text-sm text-gray-500 mb-5">
          Showing <span className="font-semibold text-kopi">{filtered.length}</span> dish{filtered.length !== 1 ? 'es' : ''}
          {hasActiveFilters && (
            <span className="text-chili-500"> (filtered)</span>
          )}
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map(dish => (
              <DishCard
                key={dish.id}
                dish={dish}
                restaurantCount={restaurantCountMap[dish.id]}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🍽️</div>
            <h3 className="text-xl font-bold text-kopi mb-2">No dishes found lah</h3>
            <p className="text-gray-500 mb-4">Try adjusting your filters, can?</p>
            <button onClick={clearFilters} className="btn-primary">
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
