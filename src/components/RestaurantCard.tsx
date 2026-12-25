import Link from 'next/link'
import Image from 'next/image'
import { MapPin, Clock } from 'lucide-react'
import type { Restaurant } from '@/data/restaurants'
import { suburbLabels } from '@/data/restaurants'

interface RestaurantCardProps {
  restaurant: Restaurant
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  const todayHours = restaurant.openingHours[0]

  return (
    <Link href={`/restaurants/${restaurant.id}`} className="group block">
      <div className="card group-hover:-translate-y-1 transition-transform duration-300">
        {/* Image */}
        <div className="relative h-48 overflow-hidden">
          <Image
            src={restaurant.heroImage}
            alt={restaurant.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="text-base font-bold text-kopi group-hover:text-chili-600 transition-colors mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>
            {restaurant.name}
          </h3>

          <div className="flex items-center gap-1 text-xs text-gray-500 mb-2">
            <MapPin className="w-3 h-3 flex-shrink-0" />
            <span>{suburbLabels[restaurant.suburb]}</span>
          </div>

          {/* Badges */}
          <div className="flex flex-wrap gap-1 mb-3">
            {restaurant.isHalal && (
              <span className="text-xs bg-pandan-100 text-pandan-800 px-2 py-0.5 rounded-full font-medium">✓ Halal</span>
            )}
            {restaurant.hasVegetarianOptions && (
              <span className="text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded-full font-medium">🥬 Veg options</span>
            )}
          </div>

          <p className="text-xs text-gray-600 line-clamp-2 mb-3">
            {restaurant.description.split('\n')[0]}
          </p>

          {/* Hours */}
          <div className="flex items-center gap-1 text-xs text-gray-500 pt-2 border-t border-gray-100">
            <Clock className="w-3 h-3" />
            <span>{todayHours ? `${todayHours.days}: ${todayHours.hours}` : 'Hours not listed'}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
