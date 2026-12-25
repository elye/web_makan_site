'use client'

import dynamic from 'next/dynamic'
import type { Restaurant } from '@/data/restaurants'

const RestaurantMap = dynamic(
  () => import('@/components/map/RestaurantMap').then(module => module.RestaurantMap),
  {
    ssr: false,
    loading: () => <div className="w-full h-64 bg-gray-100 rounded-2xl animate-pulse" />,
  }
)

const FullMap = dynamic(
  () => import('@/components/map/FullMap').then(module => module.FullMap),
  {
    ssr: false,
    loading: () => (
      <div className="flex-1 flex items-center justify-center bg-gray-50 min-h-[400px]">
        <div className="text-center">
          <div className="text-4xl mb-3 animate-pulse">🗺️</div>
          <p className="text-gray-500 text-sm">Loading map…</p>
        </div>
      </div>
    ),
  }
)

interface RestaurantMapClientProps {
  restaurants: Restaurant[]
  highlightId?: string
  height?: string
  zoom?: number
}

export function RestaurantMapClient(props: RestaurantMapClientProps) {
  return <RestaurantMap {...props} />
}

export function FullMapClient({ restaurants }: { restaurants: Restaurant[] }) {
  return <FullMap restaurants={restaurants} />
}
