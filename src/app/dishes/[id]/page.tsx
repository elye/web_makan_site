import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, Lightbulb, MapPin, ExternalLink } from 'lucide-react'
import { dishes, categoryLabels, categoryEmoji } from '@/data/dishes'
import { restaurants } from '@/data/restaurants'
import { SpiceMeter } from '@/components/SpiceMeter'
import { DietaryBadges } from '@/components/DietaryBadges'
import { RestaurantCard } from '@/components/RestaurantCard'

export function generateStaticParams() {
  return dishes.map(d => ({ id: d.id }))
}

type DishPageProps = { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: DishPageProps) {
  const { id } = await params
  const dish = dishes.find(d => d.id === id)
  if (!dish) return {}
  return {
    title: `${dish.name} in Melbourne — myMakan`,
    description: dish.tagline,
  }
}

export default async function DishPage({ params }: DishPageProps) {
  const { id } = await params
  const dish = dishes.find(d => d.id === id)
  if (!dish) notFound()

  const servingRestaurants = restaurants.filter(r => r.dishIds.includes(dish.id))

  const relatedDishes = dishes
    .filter(d => d.id !== dish.id && (d.category === dish.category || d.tags.some(t => dish.tags.includes(t))))
    .slice(0, 4)

  return (
    <div className="pt-16 pb-16 min-h-screen bg-coconut">
      {/* Back link */}
      <div className="max-w-5xl mx-auto px-4 pt-6">
        <Link href="/dishes" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-chili-600 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to all dishes
        </Link>
      </div>

      {/* Hero */}
      <div className="relative h-72 md:h-96 w-full mt-4 overflow-hidden">
        <Image
          src={dish.heroImage}
          alt={dish.name}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-kopi/80 via-kopi/20 to-transparent" />

        {/* Overlay content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 max-w-5xl mx-auto">
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-white/20 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full font-medium">
              {categoryEmoji[dish.category]} {categoryLabels[dish.category]}
            </span>
            <span className="text-white/60 text-xs">•</span>
            <span className="text-white/70 text-xs">{dish.origin}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
            {dish.name}
          </h1>
          {dish.malayName && dish.malayName !== dish.name && (
            <p className="text-white/60 text-sm mt-1 italic">{dish.malayName}</p>
          )}
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-5xl mx-auto px-4 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left — description */}
          <div className="lg:col-span-2">
            {/* Tagline */}
            <blockquote className="text-xl italic text-chili-600 font-medium mb-6 border-l-4 border-chili-400 pl-4 leading-relaxed">
              "{dish.tagline}"
            </blockquote>

            {/* Description */}
            <div className="prose prose-sm max-w-none">
              {dish.description.split('\n\n').map((para, i) => (
                <p key={i} className="text-gray-700 leading-relaxed mb-4">
                  {para}
                </p>
              ))}
            </div>

            {/* Fun fact */}
            <div className="bg-turmeric-50 border border-turmeric-200 rounded-2xl p-5 mt-6">
              <div className="flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-turmeric-600 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-turmeric-700 uppercase tracking-wider mb-1">Did you know ah?</div>
                  <p className="text-sm text-turmeric-900 leading-relaxed">{dish.funFact}</p>
                </div>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-6">
              {dish.tags.map(tag => (
                <Link
                  key={tag}
                  href={`/dishes?tag=${tag}`}
                  className="text-xs bg-gray-100 text-gray-600 hover:bg-chili-100 hover:text-chili-700 px-3 py-1.5 rounded-full transition-colors"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          </div>

          {/* Right — info panel */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-md p-5 sticky top-24">
              <h3 className="font-bold text-kopi mb-4 text-sm uppercase tracking-wider">About This Dish</h3>

              <div className="space-y-4">
                <div>
                  <div className="text-xs text-gray-400 mb-1.5">Spice Level</div>
                  <SpiceMeter level={dish.spiceLevel} />
                </div>

                <div>
                  <div className="text-xs text-gray-400 mb-1.5">Dietary Info</div>
                  <DietaryBadges dietary={dish.dietary} />
                </div>

                <div>
                  <div className="text-xs text-gray-400 mb-1.5">Origin</div>
                  <div className="text-sm font-medium text-kopi">{dish.origin}</div>
                </div>

                <div>
                  <div className="text-xs text-gray-400 mb-1.5">Available At</div>
                  <div className="text-2xl font-black text-chili-600">{servingRestaurants.length}</div>
                  <div className="text-xs text-gray-500">restaurant{servingRestaurants.length !== 1 ? 's' : ''} in Melbourne</div>
                </div>
              </div>

              <Link
                href="#restaurants"
                className="btn-primary w-full text-center mt-5 block text-sm"
              >
                <MapPin className="w-4 h-4 inline mr-1" />
                Find where to eat
              </Link>
            </div>
          </div>
        </div>

        {/* Restaurants serving this dish */}
        <div id="restaurants" className="mt-14">
          <h2 className="section-title mb-2">Where to eat {dish.name} in Melbourne</h2>
          <p className="text-gray-500 mb-6">
            {servingRestaurants.length > 0
              ? `These ${servingRestaurants.length} places got the good stuff — confirm worth trying one`
              : 'Still looking for more spots — check back soon lah!'}
          </p>

          {servingRestaurants.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {servingRestaurants.map(r => (
                <RestaurantCard key={r.id} restaurant={r} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-8 text-center shadow-sm">
              <div className="text-4xl mb-3">🔍</div>
              <p className="text-gray-500">No specific restaurants listed yet. Check back soon!</p>
            </div>
          )}
        </div>

        {/* Related dishes */}
        {relatedDishes.length > 0 && (
          <div className="mt-14">
            <h2 className="section-title mb-6">You might also like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {relatedDishes.map(related => (
                <Link key={related.id} href={`/dishes/${related.id}`} className="group">
                  <div className="relative h-32 rounded-xl overflow-hidden">
                    <Image
                      src={related.heroImage}
                      alt={related.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-2 left-2 right-2">
                      <div className="text-white text-xs font-bold">{related.name}</div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
