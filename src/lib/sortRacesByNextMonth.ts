const MONTHS_IN_YEAR = 12

/**
 * A race shown in the homepage list of featured races.
 */
export interface FeaturedRace {
  /**
   * Link to the race page, on this site or another site.
   */
  href: string
  title: string
  category: string
  distance: string
  /**
   * Month text to show, for example "March - September".
   */
  month: string
  /**
   * First month of the race season, from 1 (January) to 12 (December).
   */
  startMonth?: number
  /**
   * Last month of the race season, from 1 (January) to 12 (December).
   */
  endMonth?: number
}

const isRunningInMonth = (race: Required<FeaturedRace>, month: number) => {
  if (race.startMonth <= race.endMonth) {
    return month >= race.startMonth && month <= race.endMonth
  }
  // The race season wraps round the new year, for example November to February.
  return month >= race.startMonth || month <= race.endMonth
}

const monthsUntilRace = (race: FeaturedRace, currentMonth: number) => {
  if (!race.startMonth || !race.endMonth) {
    return MONTHS_IN_YEAR
  }
  if (isRunningInMonth(race as Required<FeaturedRace>, currentMonth)) {
    return 0
  }
  return (race.startMonth - currentMonth + MONTHS_IN_YEAR) % MONTHS_IN_YEAR
}

/**
 * Sorts races so the next race comes first, counting forward from the month of `today`.
 * A race that runs in the current month comes first. A race with no months comes last.
 * Races in the same month keep their original order.
 */
export function sortRacesByNextMonth(races: FeaturedRace[], today: Date) {
  const currentMonth = today.getMonth() + 1
  return [...races].sort(
    (firstRace, secondRace) =>
      monthsUntilRace(firstRace, currentMonth) - monthsUntilRace(secondRace, currentMonth)
  )
}
