'use client'

import { useState, useMemo, useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { dishes } from '@/data/dishes'
import { restaurants } from '@/data/restaurants'
import { DishCard } from '@/components/DishCard'
import { RestaurantCard } from '@/components/RestaurantCard'
import { SearchBar } from '@/components/SearchBar'

type Tab = 'all' | 'dishes' | 'restaurants'

export function SearchPageContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const urlQuery = searchParams.get('q') || ''

  const [activeTab, setActiveTab] = useState<Tab>('all')

  useEffect(() => {
    setActiveTab('all')
  }, [urlQuery])

  const matchedDishes = useMemo(() => {
    if (!urlQuery) return []
    const q = urlQuery.toLowerCase()
    return dishes.filter(d => {
      const names = [d.name, d.malayName, ...(d.alternateNames ?? [])].filter(Boolean) as string[]
      return (
        names.some(n => n.toLowerCase().includes(q)) ||
        d.description.toLowerCase().includes(q) ||
        d.tagline.toLowerCase().includes(q) ||
        d.tags.some(t => t.includes(q)) ||
        d.origin.toLowerCase().includes(q) ||
        d.category.includes(q)
      )
    })
  }, [urlQuery])

  const matchedRestaurants = useMemo(() => {
    if (!urlQuery) return []
    const q = urlQuery.toLowerCase()
    return restaurants.filter(r =>
      r.name.toLowerCase().includes(q) ||
      r.description.toLowerCase().includes(q) ||
      r.suburb.includes(q) ||
      r.tags.some(t => t.includes(q)) ||
      r.mustTry.some(m => m.toLowerCase().includes(q)) ||
      r.address.toLowerCase().includes(q)
    )
  }, [urlQuery])

  const totalResults = matchedDishes.length + matchedRestaurants.length

  const popularSearches = ['Nasi Lemak', 'Halal', 'CBD', 'Laksa', 'Late night', 'Vegan', 'Char Kway Teow', 'Roti Canai']

  return (
    <div className="pt-20 pb-16 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-b from-kopi to-kopi/90 text-white py-10 px-4">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-black mb-4 text-center" style={{ fontFamily: 'Playfair Display, serif' }}>
            Search lah
          </h1>
          <SearchBar
            placeholder="Dishes, restaurants, suburbs..."
            initialValue={urlQuery}
          />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 mt-8">
        {/* Popular searches */}
        {!urlQuery && (
          <div>
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Popular searches</h2>
            <div className="flex flex-wrap gap-2 mb-8">
              {popularSearches.map(term => (
                <button
                  key={term}
                  onClick={() => router.push(`/search?q=${encodeURIComponent(term)}`)}
                  className="px-4 py-2 bg-white rounded-full text-sm font-medium text-kopi hover:bg-chili-50 hover:text-chili-600 border border-gray-200 hover:border-chili-200 transition-colors shadow-sm"
                >
                  🔍 {term}
                </button>
              ))}
            </div>

            <div className="text-center py-16">
              <div className="text-5xl mb-4">🍜</div>
              <h3 className="text-xl font-bold text-kopi mb-2">What are you looking for?</h3>
              <p className="text-gray-500">Search for a dish name, restaurant, suburb, or dietary preference</p>
            </div>
          </div>
        )}

        {/* Results */}
        {urlQuery && (
          <>
            {/* Stats + tabs */}
            <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
              <div className="text-sm text-gray-500">
                {totalResults > 0
                  ? <>Found <span className="font-semibold text-kopi">{totalResults}</span> result{totalResults !== 1 ? 's' : ''} for <span className="font-semibold text-chili-600">"{urlQuery}"</span></>
                  : <>No results for <span className="font-semibold text-chili-600">"{urlQuery}"</span> — try something else lah</>
                }
              </div>

              <div className="flex gap-1">
                {(['all', 'dishes', 'restaurants'] as Tab[]).map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      activeTab === tab
                        ? 'bg-chili-600 text-white'
                        : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                    }`}
                  >
                    {tab === 'all' && `All (${totalResults})`}
                    {tab === 'dishes' && `Dishes (${matchedDishes.length})`}
                    {tab === 'restaurants' && `Restaurants (${matchedRestaurants.length})`}
                  </button>
                ))}
              </div>
            </div>

            {totalResults === 0 && (
              <div className="text-center py-16">
                <div className="text-5xl mb-4">🤷</div>
                <h3 className="text-xl font-bold text-kopi mb-2">Aiyo, nothing found lah</h3>
                <p className="text-gray-500 mb-6">Try searching for "nasi lemak", "halal", or "CBD"</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {popularSearches.slice(0, 4).map(term => (
                    <button
                      key={term}
                      onClick={() => router.push(`/search?q=${encodeURIComponent(term)}`)}
                      className="px-4 py-2 bg-white rounded-full text-sm font-medium text-kopi hover:bg-chili-50 hover:text-chili-600 border border-gray-200 transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Dishes results */}
            {(activeTab === 'all' || activeTab === 'dishes') && matchedDishes.length > 0 && (
              <section className="mb-10">
                <h2 className="section-title text-2xl mb-5">
                  Dishes {activeTab === 'all' && <span className="text-sm text-gray-400 font-normal ml-2">({matchedDishes.length})</span>}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {matchedDishes.map(dish => (
                    <DishCard
                      key={dish.id}
                      dish={dish}
                      restaurantCount={restaurants.filter(r => r.dishIds.includes(dish.id)).length}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Restaurant results */}
            {(activeTab === 'all' || activeTab === 'restaurants') && matchedRestaurants.length > 0 && (
              <section className="mb-10">
                <h2 className="section-title text-2xl mb-5">
                  Restaurants {activeTab === 'all' && <span className="text-sm text-gray-400 font-normal ml-2">({matchedRestaurants.length})</span>}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {matchedRestaurants.map(r => (
                    <RestaurantCard key={r.id} restaurant={r} />
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  )
}
