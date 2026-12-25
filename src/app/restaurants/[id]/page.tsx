import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, MapPin, Clock, CheckCircle, XCircle, ExternalLink } from 'lucide-react'
import { restaurants, suburbLabels } from '@/data/restaurants'
import { dishes } from '@/data/dishes'
import { DishCard } from '@/components/DishCard'
import { RestaurantMapClient } from '@/components/map/MapClientWrappers'

export function generateStaticParams() {
  return restaurants.map(r => ({ id: r.id }))
}

type RestaurantPageProps = { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: RestaurantPageProps) {
  const { id } = await params
  const restaurant = restaurants.find(r => r.id === id)
  if (!restaurant) return {}
  return {
    title: `${restaurant.name} — myMakan Melbourne`,
    description: `Malaysian restaurant in ${suburbLabels[restaurant.suburb]}. ${restaurant.description.slice(0, 120)}...`,
  }
}

export default async function RestaurantPage({ params }: RestaurantPageProps) {
  const { id } = await params
  const restaurant = restaurants.find(r => r.id === id)
  if (!restaurant) notFound()

  const servingDishes = dishes.filter(d => restaurant.dishIds.includes(d.id))

  return (
    <div className="pt-16 pb-16 min-h-screen bg-coconut">
      {/* Back */}
      <div className="max-w-5xl mx-auto px-4 pt-6">
        <Link href="/restaurants" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-chili-600 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to all restaurants
        </Link>
      </div>

      {/* Hero */}
      <div className="relative h-72 md:h-96 w-full mt-4 overflow-hidden">
        <Image
          src={restaurant.heroImage}
          alt={restaurant.name}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-kopi/90 via-kopi/30 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 p-6 max-w-5xl mx-auto">
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-white/20 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full font-medium">
              <MapPin className="w-3 h-3 inline mr-1" />
              {suburbLabels[restaurant.suburb]}
            </span>
            {restaurant.isHalal && (
              <span className="bg-pandan-600/80 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full font-medium">
                ✓ Halal
              </span>
            )}
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
            {restaurant.name}
          </h1>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-5xl mx-auto px-4 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left — description + must try */}
          <div className="lg:col-span-2">
            {/* About */}
            <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
              <h2 className="text-xl font-bold text-kopi mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                About this place
              </h2>
              {restaurant.description.split('\n\n').map((para, i) => (
                <p key={i} className="text-gray-700 leading-relaxed mb-3 text-sm">
                  {para}
                </p>
              ))}
            </div>

            {/* Must Try */}
            <div className="bg-chili-50 border border-chili-100 rounded-2xl p-6 mb-6">
              <h2 className="text-xl font-bold text-kopi mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                🌟 Must Try Here
              </h2>
              <div className="flex flex-wrap gap-2">
                {restaurant.mustTry.map(item => {
                  const matchedDish = dishes.find(d =>
                    d.name.toLowerCase() === item.toLowerCase() ||
                    (d.alternateNames ?? []).some(a => a.toLowerCase() === item.toLowerCase())
                  )
                  return matchedDish ? (
                    <Link
                      key={item}
                      href={`/dishes/${matchedDish.id}`}
                      className="bg-chili-600 hover:bg-chili-700 text-white px-3 py-1.5 rounded-full text-sm font-medium transition-colors inline-flex items-center gap-1 group"
                    >
                      {item}
                      <span className="opacity-60 group-hover:opacity-100 transition-opacity text-xs">↗</span>
                    </Link>
                  ) : (
                    <span key={item} className="bg-chili-100 text-chili-800 px-3 py-1.5 rounded-full text-sm font-medium">
                      {item}
                    </span>
                  )
                })}
              </div>
              <p className="text-xs text-chili-500 mt-3">Tap a dish to learn more about it</p>
            </div>

            {/* Atmosphere + Parking */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <h3 className="font-bold text-kopi text-sm mb-2">🏮 Atmosphere</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{restaurant.atmosphere}</p>
              </div>
              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <h3 className="font-bold text-kopi text-sm mb-2">🚗 Parking</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{restaurant.parkingInfo}</p>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {restaurant.tags.filter(tag => !['budget', 'mid-range', 'fine-dining'].includes(tag)).map(tag => (
                <span
                  key={tag}
                  className="text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right — info panel */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-md p-5 sticky top-24">
              <h3 className="font-bold text-kopi mb-4 text-sm uppercase tracking-wider">Info</h3>

              {/* Quick facts */}
              <div className="space-y-3 mb-5 pb-5 border-b border-gray-100">
                <InfoRow icon="📍" label="Suburb" value={suburbLabels[restaurant.suburb]} />
                {restaurant.phone && <InfoRow icon="📞" label="Phone" value={restaurant.phone} />}
                {restaurant.established && <InfoRow icon="🏠" label="Est." value={restaurant.established.toString()} />}

                <div className="flex items-start gap-2">
                  <span className="text-base w-5">✓</span>
                  <div className="flex-1">
                    <div className="text-xs text-gray-400">Halal</div>
                    <div className="flex items-center gap-1 mt-0.5">
                      {restaurant.isHalal
                        ? <><CheckCircle className="w-4 h-4 text-pandan-600" /><span className="text-sm font-medium text-pandan-700">Yes, halal food</span></>
                        : <><XCircle className="w-4 h-4 text-gray-300" /><span className="text-sm text-gray-500">Not listed as halal</span></>
                      }
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <span className="text-base w-5">🥬</span>
                  <div className="flex-1">
                    <div className="text-xs text-gray-400">Vegetarian Options</div>
                    <div className="flex items-center gap-1 mt-0.5">
                      {restaurant.hasVegetarianOptions
                        ? <><CheckCircle className="w-4 h-4 text-pandan-600" /><span className="text-sm font-medium text-pandan-700">Available</span></>
                        : <><XCircle className="w-4 h-4 text-gray-300" /><span className="text-sm text-gray-500">Limited options</span></>
                      }
                    </div>
                  </div>
                </div>
              </div>

              {/* Opening hours */}
              {restaurant.openingHours.length > 0 && (
                <>
                  <h3 className="font-bold text-kopi mb-3 text-sm">Opening Hours</h3>
                  <div className="space-y-1.5">
                    {restaurant.openingHours.map((oh, i) => (
                      <div key={i} className="flex justify-between text-sm">
                        <span className="text-gray-500 font-medium">{oh.days}</span>
                        <span className={`font-medium ${oh.hours === 'Closed' ? 'text-chili-400' : 'text-kopi'}`}>{oh.hours}</span>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {restaurant.website && (
                <a
                  href={restaurant.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary w-full text-center mt-5 flex items-center justify-center gap-2 text-sm"
                >
                  <ExternalLink className="w-4 h-4" />
                  Visit Website
                </a>
              )}

              {/* Address link */}
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(restaurant.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full text-center mt-5 flex items-center justify-center gap-2 text-sm"
              >
                <MapPin className="w-4 h-4" />
                Get Directions
              </a>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="mt-10">
          <h2 className="section-title text-2xl mb-4">📍 Find us on the map</h2>
          <RestaurantMapClient
            restaurants={[restaurant]}
            highlightId={restaurant.id}
            height="320px"
            zoom={16}
          />
          <div className="flex items-center justify-between mt-3">
            <p className="text-sm text-gray-500">{restaurant.address}</p>
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(restaurant.address)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-chili-600 hover:text-chili-700 font-medium flex items-center gap-1"
            >
              Open in Google Maps ↗
            </a>
          </div>
        </div>

        {/* Dishes available here */}
        {servingDishes.length > 0 && (
          <div className="mt-14">
            <h2 className="section-title mb-2">What they serve</h2>
            <p className="text-gray-500 mb-6">
              All the Malaysian dishes you can order here — click each one to learn more
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {servingDishes.map(dish => (
                <DishCard key={dish.id} dish={dish} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function InfoRow({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2">
      <span className="text-base w-5">{icon}</span>
      <div className="flex-1">
        <div className="text-xs text-gray-400">{label}</div>
        <div className="text-sm font-medium text-kopi">{value}</div>
      </div>
    </div>
  )
}
