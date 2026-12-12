const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/
const CLOCK = /^([01]\d|2[0-3]):([0-5]\d)$/

/** "2027-01-16" → { weekday: "SAT", monthDay: "January 16" }, or null if it isn't a date. */
export function formatGigDate(isoDate: string): { weekday: string; monthDay: string } | null {
  const m = ISO_DATE.exec(isoDate)
  if (!m) return null
  const [, y, mo, d] = m.map(Number)
  // UTC throughout so a calendar date never shifts a day with the server's or reader's timezone.
  const date = new Date(Date.UTC(y, mo - 1, d))
  if (date.getUTCMonth() !== mo - 1 || date.getUTCDate() !== d) return null
  return {
    weekday: date.toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' }).toUpperCase(),
    monthDay: date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', timeZone: 'UTC' }),
  }
}

/** "19:00" → "7 PM", "19:30" → "7:30 PM". Returns null for anything that isn't HH:mm. */
export function formatClockTime(time: string | null | undefined): string | null {
  const m = time ? CLOCK.exec(time.trim()) : null
  if (!m) return null
  const hours = Number(m[1])
  const minutes = m[2]
  const suffix = hours < 12 ? 'AM' : 'PM'
  const h12 = hours % 12 === 0 ? 12 : hours % 12
  return minutes === '00' ? `${h12} ${suffix}` : `${h12}:${minutes} ${suffix}`
}

/** "7 PM", or "7 – 11 PM" / "11 AM – 2 PM" when an end time is known. */
export function formatTimeRange(start: string | null | undefined, end?: string | null): string | null {
  const from = formatClockTime(start)
  if (!from) return null
  const to = formatClockTime(end)
  if (!to) return from
  const [fromTime, fromSuffix] = from.split(' ')
  const [, toSuffix] = to.split(' ')
  return fromSuffix === toSuffix ? `${fromTime} – ${to}` : `${from} – ${to}`
}
