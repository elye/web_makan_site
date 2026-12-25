import { restaurants } from '@/data/restaurants'
import { MapPin } from 'lucide-react'
import { FullMapClient } from '@/components/map/MapClientWrappers'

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
        <FullMapClient restaurants={restaurants} />
      </div>
    </div>
  )
}
