import Link from 'next/link'
import Image from 'next/image'
import { Search, ArrowRight, MapPin, Flame, Map } from 'lucide-react'
import { dishes, categoryLabels, categoryEmoji, type Category } from '@/data/dishes'
import { restaurants } from '@/data/restaurants'
import { DishCard } from '@/components/DishCard'
import { RestaurantCard } from '@/components/RestaurantCard'
import { SearchBar } from '@/components/SearchBar'
import { NewsletterForm } from '@/components/NewsletterForm'

const moods = [
  {
    emoji: '🔥',
    label: 'Confirm Spicy',
    description: 'Your mouth will thank you later... or not',
    href: '/search?q=spicy',
    bg: 'from-chili-500 to-chili-700',
  },
  {
    emoji: '🌙',
    label: 'Late Night Mamak',
    description: '2am hunger? We got you covered lah',
    href: '/search?q=late-night',
    bg: 'from-indigo-500 to-purple-700',
  },
  {
    emoji: '💚',
    label: 'No Pork, No Problem',
    description: 'Halal and veg-friendly options here',
    href: '/search?q=halal',
    bg: 'from-pandan-500 to-pandan-700',
  },
  {
    emoji: '🏮',
    label: 'Comfort Food',
    description: 'Missing home? These dishes hit different',
    href: '/search?q=comfort-food',
    bg: 'from-turmeric-500 to-orange-600',
  },
  {
    emoji: '👛',
    label: 'On a Budget',
    description: 'Shiok food that won\'t break your wallet',
    href: '/search?q=budget',
    bg: 'from-blue-500 to-blue-700',
  },
  {
    emoji: '👨‍👩‍👧‍👦',
    label: 'Group Makan',
    description: 'Bring the whole gang, the more the merrier',
    href: '/restaurants',
    bg: 'from-pink-500 to-rose-600',
  },
]

const categories = Object.keys(categoryLabels) as Category[]

export default function HomePage() {
  const featuredDishes = dishes.filter(d => d.featured).slice(0, 6)
  const featuredRestaurants = restaurants.filter(r => r.featured).slice(0, 4)

  return (
    <div className="bg-coconut">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&q=80"
            alt="Malaysian food spread"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-kopi/70 via-kopi/50 to-coconut/90" />
        </div>

        {/* Decorative batik-inspired patterns */}
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-chili-400 blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-turmeric-400 blur-3xl" />
          <div className="absolute top-1/2 left-1/3 w-48 h-48 rounded-full bg-pandan-400 blur-3xl" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center pt-24">
          {/* Tagline pill */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
            <MapPin className="w-4 h-4 text-turmeric-300" />
            <span className="text-white/90 text-sm font-medium">Malaysian Food in Melbourne</span>
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-white mb-4 leading-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
            Makan time,<br />
            <span className="text-turmeric-300">Melbourne!</span>
          </h1>

          <p className="text-lg sm:text-xl text-white/80 mb-4 max-w-2xl mx-auto leading-relaxed">
            Craving that shiok Malaysian food ah? From nasi lemak to char kway teow,
            we know exactly where to find the best Malaysian grub in Melbourne, can!
          </p>

          <p className="text-sm text-white/50 mb-10 italic">
            "Eh, where got makan?" — now you know where lah.
          </p>

          {/* Search bar */}
          <div className="max-w-xl mx-auto mb-8">
            <SearchBar placeholder="Search dishes, restaurants, suburbs..." />
          </div>

          {/* Quick CTAs */}
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/dishes" className="btn-primary">
              Explore Dishes
            </Link>
            <Link href="/restaurants" className="btn-secondary">
              Find Restaurants
            </Link>
          </div>

          {/* Quick stats */}
          <div className="flex justify-center gap-8 mt-12">
            {[
              { value: `${dishes.length}+`, label: 'Dishes' },
              { value: `${restaurants.length}+`, label: 'Restaurants' },
              { value: '10+', label: 'Suburbs' },
            ].map(stat => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-black text-turmeric-300">{stat.value}</div>
                <div className="text-xs text-white/60">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-bounce">
          <div className="w-5 h-8 border-2 border-white/40 rounded-full flex items-start justify-center p-1">
            <div className="w-1 h-2 bg-white/60 rounded-full" />
          </div>
        </div>
      </section>

      {/* Category Strips */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="section-title mb-2">What are you craving?</h2>
          <p className="text-gray-500">Pick your poison lah — everything is good one</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {categories.map(cat => (
            <Link
              key={cat}
              href={`/dishes?category=${cat}`}
              className="group bg-white rounded-2xl p-5 text-center shadow-sm hover:shadow-md border-2 border-transparent hover:border-chili-200 transition-all duration-200 hover:-translate-y-0.5"
            >
              <div className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-200">
                {categoryEmoji[cat]}
              </div>
              <div className="text-sm font-semibold text-kopi group-hover:text-chili-600 transition-colors">
                {categoryLabels[cat]}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="py-8 px-4 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="section-title">Popular Dishes</h2>
            <p className="text-gray-500 mt-1">The ones everyone keep ordering, one</p>
          </div>
          <Link href="/dishes" className="flex items-center gap-1 text-chili-600 hover:text-chili-700 font-medium text-sm">
            See all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredDishes.map(dish => (
            <DishCard
              key={dish.id}
              dish={dish}
              restaurantCount={dish.restaurantIds.length}
            />
          ))}
        </div>
      </section>

      {/* Mood Selector */}
      <section className="py-16 bg-kopi/5 mt-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="section-title mb-2">What mood today?</h2>
            <p className="text-gray-500">Confirm we have something for every occasion</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {moods.map(mood => (
              <Link key={mood.label} href={mood.href} className="group">
                <div className={`bg-gradient-to-br ${mood.bg} rounded-2xl p-6 text-white hover:scale-105 transition-transform duration-200 shadow-md hover:shadow-xl`}>
                  <div className="text-4xl mb-3">{mood.emoji}</div>
                  <div className="font-bold text-lg mb-1">{mood.label}</div>
                  <div className="text-sm text-white/80">{mood.description}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Restaurants */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="section-title">Top Restaurants</h2>
            <p className="text-gray-500 mt-1">The places Malaysians actually go to, not tourist trap one</p>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/map" className="flex items-center gap-1 text-kopi hover:text-chili-600 font-medium text-sm border border-gray-200 px-3 py-1.5 rounded-full hover:border-chili-300 transition-colors">
              <Map className="w-3.5 h-3.5" /> Map view
            </Link>
            <Link href="/restaurants" className="flex items-center gap-1 text-chili-600 hover:text-chili-700 font-medium text-sm">
              See all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredRestaurants.map(r => (
            <RestaurantCard key={r.id} restaurant={r} />
          ))}
        </div>
      </section>

      {/* Malaysia Food Education Banner */}
      <section className="py-16 bg-gradient-to-r from-chili-600 to-chili-800 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="text-5xl mb-4">🇲🇾</div>
          <h2 className="text-3xl md:text-4xl font-black mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            New to Malaysian food ah?
          </h2>
          <p className="text-white/80 text-lg mb-6 max-w-2xl mx-auto leading-relaxed">
            Malaysian food is a beautiful blend of Malay, Chinese, Indian, and Peranakan cooking traditions.
            Every dish tells a story of centuries of culture mixing together in the most delicious way possible.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
            {[
              { icon: '🌶️', title: 'Bold & Spicy', desc: 'Generous use of chilli, lemongrass, galangal, and rempah (spice pastes)' },
              { icon: '🥥', title: 'Coconut Everything', desc: 'Coconut milk makes it creamy, coconut gives it fragrance, coconut makes it shiok' },
              { icon: '🫙', title: 'All Races, One Table', desc: 'Malay, Chinese, Indian — all cooking side by side, all learning from each other' },
            ].map(item => (
              <div key={item.title} className="bg-white/10 rounded-xl p-5 text-left">
                <div className="text-2xl mb-2">{item.icon}</div>
                <div className="font-bold mb-1">{item.title}</div>
                <div className="text-sm text-white/70">{item.desc}</div>
              </div>
            ))}
          </div>
          <Link href="/dishes" className="inline-flex items-center gap-2 bg-white text-chili-700 px-8 py-3 rounded-full font-semibold hover:bg-turmeric-50 transition-colors shadow-lg">
            <Flame className="w-4 h-4" />
            Start Exploring
          </Link>
        </div>
      </section>

      {/* Newsletter / Stay updated */}
      <section className="py-16 px-4 max-w-2xl mx-auto text-center">
        <div className="bg-white rounded-3xl shadow-lg p-8 md:p-10">
          <div className="text-4xl mb-4">📬</div>
          <h2 className="text-2xl font-bold mb-2 text-kopi" style={{ fontFamily: 'Playfair Display, serif' }}>
            New restaurant just opened ah?
          </h2>
          <p className="text-gray-500 mb-6">
            Subscribe to get updates when new Malaysian restaurants open in Melbourne. We confirm let you know first one.
          </p>
          <NewsletterForm />
          <p className="text-xs text-gray-400 mt-3">No spam one, promise. Only good food news.</p>
        </div>
      </section>
    </div>
  )
}
