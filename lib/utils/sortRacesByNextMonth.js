const MONTHS_IN_YEAR = 12

const isRunningInMonth = (race, month) => {
  if (race.startMonth <= race.endMonth) {
    return month >= race.startMonth && month <= race.endMonth
  }
  // The race season wraps round the new year, for example November to February.
  return month >= race.startMonth || month <= race.endMonth
}

const monthsUntilRace = (race, currentMonth) => {
  if (!race.startMonth || !race.endMonth) {
    return MONTHS_IN_YEAR
  }
  if (isRunningInMonth(race, currentMonth)) {
    return 0
  }
  return (race.startMonth - currentMonth + MONTHS_IN_YEAR) % MONTHS_IN_YEAR
}

/**
 * Sorts races so the next race comes first, counting forward from the month of `today`.
 * Each race needs `startMonth` and `endMonth` as numbers from 1 (January) to 12 (December).
 * A race that runs in the current month comes first. A race with no months comes last.
 * Races in the same month keep their original order.
 */
export default function sortRacesByNextMonth(races, today) {
  const currentMonth = today.getMonth() + 1
  return [...races].sort(
    (firstRace, secondRace) =>
      monthsUntilRace(firstRace, currentMonth) - monthsUntilRace(secondRace, currentMonth)
  )
}
