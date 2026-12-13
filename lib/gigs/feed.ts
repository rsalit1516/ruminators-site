import { z } from 'zod'
import { formatGigDate } from '@/lib/gigs/format'

const REFRESH_MS = 5 * 60_000
const RETRY_MS = 60_000
const TIMEOUT_MS = 6_000
const ATTEMPTS = 2
const BAND_TIME_ZONE = 'America/New_York'

export type Gig = {
  /** Calendar date, YYYY-MM-DD. */
  date: string
  /** 24-hour HH:mm, local to the venue. */
  startTime: string | null
  endTime: string | null
  venueName: string
  streetAddress: string | null
  /** e.g. "Boca Raton, FL" */
  place: string | null
  postalCode: string | null
}

/** `unavailable` means we don't know, which is not the same as having no shows. */
export type GigFeedResult = { status: 'ok'; gigs: Gig[] } | { status: 'unavailable' }

const optionalText = z
  .string()
  .nullish()
  .transform((s) => s?.trim() || null)

const feedSchema = z.object({ gigs: z.array(z.unknown()) })

const gigSchema = z.object({
  date: z.string().refine((date) => formatGigDate(date) !== null, 'not a YYYY-MM-DD date'),
  startTime: optionalText,
  endTime: optionalText,
  venue: z.object({
    name: z.string().trim().min(1),
    streetAddress: optionalText,
    city: optionalText,
    state: optionalText,
    postalCode: optionalText,
  }),
})

/** Soonest first. Skips an entry it can't read, unless that's all of them. Throws if it isn't a gig feed. */
export function parseGigFeed(data: unknown): Gig[] {
  const entries = feedSchema.parse(data).gigs
  const gigs = entries.flatMap((entry): Gig[] => {
    const result = gigSchema.safeParse(entry)
    if (!result.success) {
      console.warn(`Skipped a gig in the feed:\n${z.prettifyError(result.error)}`)
      return []
    }
    const { date, startTime, endTime, venue } = result.data
    return [
      {
        date,
        startTime,
        endTime,
        venueName: venue.name,
        streetAddress: venue.streetAddress,
        place: [venue.city, venue.state].filter(Boolean).join(', ') || null,
        postalCode: venue.postalCode,
      },
    ]
  })
  if (entries.length > 0 && gigs.length === 0) throw new Error('No gig in the feed could be read')
  const sortKey = (gig: Gig) => `${gig.date} ${gig.startTime ?? '99:99'}`
  return gigs.sort((a, b) => sortKey(a).localeCompare(sortKey(b)))
}

/** Fetches the feed, trying twice: the setlists app can fail its first request after being idle. */
export async function fetchGigFeed(url = process.env.GIG_FEED_URL): Promise<Gig[]> {
  if (!url) throw new Error('GIG_FEED_URL is not set')
  for (let attempt = 1; ; attempt++) {
    try {
      // createGigFeed does the caching; Next's fetch cache would serve a stale list after a quiet spell.
      const res = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(TIMEOUT_MS) })
      if (!res.ok) throw new Error(`The gig feed answered ${res.status}`)
      return parseGigFeed(await res.json())
    } catch (error) {
      if (attempt === ATTEMPTS) throw error
    }
  }
}

function bandToday(now: number): string {
  // en-CA formats dates as YYYY-MM-DD.
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: BAND_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now)
}

/**
 * Remembers the list for a few minutes and, if a refresh fails, keeps serving the last good one.
 * Never rejects.
 */
export function createGigFeed(load: () => Promise<Gig[]>, now: () => number = Date.now) {
  let lastGood: Gig[] | null = null
  let refreshAt = 0
  let refreshing: Promise<void> | null = null

  async function refresh() {
    try {
      lastGood = await load()
      refreshAt = now() + REFRESH_MS
    } catch (error) {
      console.error(lastGood ? 'Gig feed failed; serving the last good list:' : 'Gig feed failed:', error)
      refreshAt = now() + RETRY_MS
    }
  }

  return async function getUpcomingGigs(): Promise<GigFeedResult> {
    if (now() >= refreshAt) {
      refreshing ??= refresh().finally(() => {
        refreshing = null
      })
      await refreshing
    }
    if (!lastGood) return { status: 'unavailable' }
    // The feed leaves out past gigs, but a list kept through an outage can outlive its first shows.
    const today = bandToday(now())
    return { status: 'ok', gigs: lastGood.filter((gig) => gig.date >= today) }
  }
}

export const getUpcomingGigs = createGigFeed(() => fetchGigFeed())
