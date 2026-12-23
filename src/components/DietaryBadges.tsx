import type { Dietary } from '@/data/dishes'

const badgeConfig: Record<Dietary, { label: string; className: string }> = {
  'halal': { label: '✓ Halal', className: 'bg-pandan-100 text-pandan-800 border border-pandan-200' },
  'vegetarian': { label: '🥬 Vegetarian', className: 'bg-green-50 text-green-700 border border-green-200' },
  'vegan': { label: '🌱 Vegan', className: 'bg-green-100 text-green-800 border border-green-300' },
  'contains-pork': { label: '🐷 Contains Pork', className: 'bg-orange-50 text-orange-700 border border-orange-200' },
  'contains-seafood': { label: '🦐 Seafood', className: 'bg-blue-50 text-blue-700 border border-blue-200' },
}

interface DietaryBadgesProps {
  dietary: Dietary[]
  size?: 'sm' | 'md'
}

export function DietaryBadges({ dietary, size = 'md' }: DietaryBadgesProps) {
  const textSize = size === 'sm' ? 'text-xs' : 'text-xs'
  const padding = size === 'sm' ? 'px-2 py-0.5' : 'px-2.5 py-1'

  return (
    <div className="flex flex-wrap gap-1.5">
      {dietary.map((d) => {
        const config = badgeConfig[d]
        return (
          <span
            key={d}
            className={`${textSize} font-medium ${padding} rounded-full ${config.className}`}
          >
            {config.label}
          </span>
        )
      })}
    </div>
  )
}
