import type { SpiceLevel } from '@/data/dishes'

const spiceLabels: Record<SpiceLevel, string> = {
  1: 'Mild lah',
  2: 'Got a kick',
  3: 'Shiok spicy',
  4: 'Serious heat!',
  5: 'Confirm crying',
}

interface SpiceMeterProps {
  level: SpiceLevel
  size?: 'sm' | 'md'
}

export function SpiceMeter({ level, size = 'md' }: SpiceMeterProps) {
  const pepperSize = size === 'sm' ? 'text-sm' : 'text-base'

  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((i) => (
          <span
            key={i}
            className={`${pepperSize} transition-all duration-200 ${
              i <= level ? 'opacity-100' : 'opacity-20'
            } ${i <= level && level >= 4 ? 'spice-active' : ''}`}
            title={`Spice level ${level}/5`}
          >
            🌶️
          </span>
        ))}
      </div>
      <span className={`text-xs font-medium text-chili-700 ${size === 'sm' ? 'hidden sm:inline' : ''}`}>
        {spiceLabels[level]}
      </span>
    </div>
  )
}
