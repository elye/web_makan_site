import Link from 'next/link'
import { ChefHat, Heart, MapPin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-kopi text-white/80 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-chili-600 rounded-lg flex items-center justify-center">
                <ChefHat className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-lg text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
                my<span className="text-chili-400">Makan</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-white/60">
              Your guide to Malaysian food in Melbourne, can. From nasi lemak to laksa, we know where to find the good stuff lah.
            </p>
            <div className="flex items-center gap-1 mt-3 text-xs text-white/40">
              <MapPin className="w-3 h-3" />
              <span>Based in Melbourne, Australia</span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Explore</h4>
            <div className="space-y-2">
              {[
                { href: '/dishes', label: 'All Dishes' },
                { href: '/dishes?category=rice', label: 'Rice Dishes' },
                { href: '/dishes?category=noodles', label: 'Noodle Dishes' },
                { href: '/restaurants', label: 'All Restaurants' },
                { href: '/search', label: 'Search Everything' },
              ].map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-sm hover:text-chili-400 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* By suburb */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">By Suburb</h4>
            <div className="space-y-2">
              {[
                { href: '/restaurants?suburb=cbd', label: 'Melbourne CBD' },
                { href: '/restaurants?suburb=richmond', label: 'Richmond' },
                { href: '/restaurants?suburb=fitzroy', label: 'Fitzroy' },
                { href: '/restaurants?suburb=footscray', label: 'Footscray' },
                { href: '/restaurants?suburb=box-hill', label: 'Box Hill' },
                { href: '/restaurants?suburb=glen-waverley', label: 'Glen Waverley' },
              ].map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-sm hover:text-chili-400 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/40">
            © 2025 myMakan. Made with <Heart className="w-3 h-3 inline text-chili-400" /> for Malaysians in Melbourne.
          </p>
          <p className="text-xs text-white/40 italic">
            "Eh, where got makan?" — now you know where lah.
          </p>
        </div>
      </div>
    </footer>
  )
}
