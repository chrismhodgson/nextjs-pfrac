import type { FeaturedRace } from '@/lib/sortRacesByNextMonth'

/**
 * Races shown on the homepage. `startMonth` and `endMonth` are numbers from 1 (January) to 12 (December).
 */
export const featuredRaces: FeaturedRace[] = [
  {
    href: 'http://www.trunce.org/',
    title: 'Trunce (9 races)',
    category: 'Fell',
    distance: '6.4km',
    month: 'March - September',
    startMonth: 3,
    endMonth: 9,
  },
  {
    href: '/races/hartcliff-hill',
    title: 'Hartcliff Hill',
    category: 'Fell',
    distance: '7.4km',
    month: 'April',
    startMonth: 4,
    endMonth: 4,
  },
  {
    href: '/races/barnsley-boundary-relay',
    title: 'Barnsley Boundary Relay',
    category: 'Multi-terrain',
    distance: '115km (10 legs)',
    month: 'June',
    startMonth: 6,
    endMonth: 6,
  },
  {
    href: '/races/penistone-10k',
    title: 'Penistone 10K',
    category: 'Road',
    distance: '10km',
    month: 'June',
    startMonth: 6,
    endMonth: 6,
  },
  {
    href: '/races/thurlstone-chase',
    title: 'Thurlstone Chase',
    category: 'Fell',
    distance: '6.75km',
    month: 'July',
    startMonth: 7,
    endMonth: 7,
  },
  {
    href: '/races/ambles-revenge',
    title: "Amble's Revenge",
    category: 'Trail',
    distance: '12.5km',
    month: 'December',
    startMonth: 12,
    endMonth: 12,
  },
]
