import Link from 'next/link'
import Image from 'next/image'
import { MapPin, Star, Clock } from 'lucide-react'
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
          {/* Price badge */}
          <div className="absolute top-3 left-3">
            <span className="bg-white/90 backdrop-blur-sm text-xs font-bold px-2.5 py-1 rounded-full text-kopi">
              {restaurant.priceRange}
            </span>
          </div>
          {/* Featured */}
          {restaurant.featured && (
            <div className="absolute top-3 right-3">
              <span className="bg-turmeric-400 text-kopi text-xs font-bold px-2.5 py-1 rounded-full">
                ★ Featured
              </span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          {/* Rating overlay */}
          <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
            <Star className="w-3.5 h-3.5 fill-turmeric-400 text-turmeric-400" />
            <span className="text-xs font-bold text-kopi">{restaurant.rating}</span>
            <span className="text-xs text-gray-500">({restaurant.reviewCount.toLocaleString()})</span>
          </div>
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
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
              restaurant.priceRange === '$' ? 'bg-blue-50 text-blue-700' :
              restaurant.priceRange === '$$' ? 'bg-purple-50 text-purple-700' :
              'bg-pink-50 text-pink-700'
            }`}>
              {restaurant.priceRange === '$' ? 'Budget friendly' : restaurant.priceRange === '$$' ? 'Mid-range' : 'Fine dining'}
            </span>
          </div>

          <p className="text-xs text-gray-600 line-clamp-2 mb-3">
            {restaurant.description.split('\n')[0]}
          </p>

          {/* Hours */}
          <div className="flex items-center gap-1 text-xs text-gray-500 pt-2 border-t border-gray-100">
            <Clock className="w-3 h-3" />
            <span>{todayHours.days}: {todayHours.hours}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
