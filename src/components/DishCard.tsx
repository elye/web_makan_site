import Link from 'next/link'
import Image from 'next/image'
import type { Dish } from '@/data/dishes'
import { categoryLabels, categoryEmoji } from '@/data/dishes'
import { SpiceMeter } from './SpiceMeter'
import { DietaryBadges } from './DietaryBadges'

interface DishCardProps {
  dish: Dish
  restaurantCount?: number
}

export function DishCard({ dish, restaurantCount }: DishCardProps) {
  return (
    <Link href={`/dishes/${dish.id}`} className="group block">
      <div className="card group-hover:-translate-y-1 transition-transform duration-300">
        {/* Image */}
        <div className="relative h-52 overflow-hidden">
          <Image
            src={dish.heroImage}
            alt={dish.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {/* Category badge */}
          <div className="absolute top-3 left-3">
            <span className="bg-white/90 backdrop-blur-sm text-xs font-semibold px-2.5 py-1 rounded-full text-kopi">
              {categoryEmoji[dish.category]} {categoryLabels[dish.category]}
            </span>
          </div>
          {/* Featured badge */}
          {dish.featured && (
            <div className="absolute top-3 right-3">
              <span className="bg-chili-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                ★ Popular
              </span>
            </div>
          )}
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="mb-2">
            <h3 className="text-lg font-bold text-kopi group-hover:text-chili-600 transition-colors" style={{ fontFamily: 'Playfair Display, serif' }}>
              {dish.name}
            </h3>
            {dish.malayName && dish.malayName !== dish.name && (
              <p className="text-xs text-gray-400 italic">{dish.malayName}</p>
            )}
          </div>

          <p className="text-sm text-gray-600 mb-3 line-clamp-2 leading-relaxed italic text-chili-700 font-medium">
            "{dish.tagline}"
          </p>

          <SpiceMeter level={dish.spiceLevel} size="sm" />

          <div className="mt-3">
            <DietaryBadges dietary={dish.dietary} size="sm" />
          </div>

          {restaurantCount !== undefined && (
            <div className="mt-3 pt-3 border-t border-gray-100 text-xs text-gray-500">
              Available at <span className="font-semibold text-chili-600">{restaurantCount}</span> restaurant{restaurantCount !== 1 ? 's' : ''} in Melbourne
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}
