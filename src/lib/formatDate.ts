import { siteMetadata } from '@/data/siteMetadata'

const DEFAULT_FORMAT: Intl.DateTimeFormatOptions = {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
}

/**
 * Formats a date for display, for example "December 14, 2026".
 * Dates come from front matter without a time, so they are formatted in UTC to keep the same day.
 */
export function formatDate(date: Date, format: Intl.DateTimeFormatOptions = DEFAULT_FORMAT) {
  return date.toLocaleDateString(siteMetadata.locale, { ...format, timeZone: 'UTC' })
}
