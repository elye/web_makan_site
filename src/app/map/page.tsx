import dynamic from 'next/dynamic'
import { restaurants } from '@/data/restaurants'
import { MapPin } from 'lucide-react'

const FullMap = dynamic(
  () => import('@/components/map/FullMap').then(m => m.FullMap),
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

export const metadata = {
  title: 'Map — Find Malaysian Food Near You | myMakan',
  description: 'Find Malaysian restaurants near you in Melbourne. Search by suburb or use your location to discover the closest Malaysian food.',
}

export default function MapPage() {
  return (
    <div className="pt-16 h-screen flex flex-col">
      {/* Header bar */}
      <div className="bg-kopi text-white px-4 py-3 flex items-center gap-3 flex-shrink-0">
        <MapPin className="w-5 h-5 text-chili-400" />
        <div>
          <h1 className="font-bold text-base leading-none" style={{ fontFamily: 'Playfair Display, serif' }}>
            Find Malaysian Food Near You
          </h1>
          <p className="text-white/60 text-xs mt-0.5">
            {restaurants.length} restaurants across Melbourne — tap a pin to explore
          </p>
        </div>
      </div>

      {/* Full-height map + sidebar */}
      <div className="flex-1 overflow-hidden" style={{ minHeight: 0 }}>
        <FullMap restaurants={restaurants} />
      </div>
    </div>
  )
}
