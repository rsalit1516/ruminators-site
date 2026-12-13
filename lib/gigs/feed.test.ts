import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createGigFeed, fetchGigFeed, parseGigFeed, type Gig } from '@/lib/gigs/feed'

const entry = {
  date: '2027-01-16',
  startTime: '19:00',
  endTime: '23:00',
  venue: {
    name: 'Boca Tiki Bar',
    streetAddress: '2901 N Federal Hwy',
    city: 'Boca Raton',
    state: 'FL',
    postalCode: '33431',
  },
}
const gig: Gig = {
  date: '2027-01-16',
  startTime: '19:00',
  endTime: '23:00',
  venueName: 'Boca Tiki Bar',
  streetAddress: '2901 N Federal Hwy',
  place: 'Boca Raton, FL',
  postalCode: '33431',
}

beforeEach(() => {
  vi.spyOn(console, 'warn').mockImplementation(() => {})
  vi.spyOn(console, 'error').mockImplementation(() => {})
})
afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe('parseGigFeed', () => {
  it('maps an entry, ignoring fields it does not know', () => {
    expect(parseGigFeed({ gigs: [{ ...entry, notes: 'secret' }] })).toEqual([gig])
  })

  it('accepts null and blank optional fields', () => {
    const venue = { name: 'The Walk', streetAddress: ' ', city: null, state: 'FL', postalCode: null }
    expect(parseGigFeed({ gigs: [{ date: '2027-01-16', startTime: null, endTime: null, venue }] })).toEqual([
      { date: '2027-01-16', startTime: null, endTime: null, venueName: 'The Walk', streetAddress: null, place: 'FL', postalCode: null },
    ])
  })

  it('orders by date, then start time, with unknown times last', () => {
    const at = (date: string, startTime: string | null) => ({ ...entry, date, startTime })
    const gigs = parseGigFeed({
      gigs: [at('2027-02-01', '18:00'), at('2027-01-16', null), at('2027-01-16', '20:00'), at('2027-01-16', '13:00')],
    })
    expect(gigs.map((g) => `${g.date} ${g.startTime}`)).toEqual([
      '2027-01-16 13:00',
      '2027-01-16 20:00',
      '2027-01-16 null',
      '2027-02-01 18:00',
    ])
  })

  it('accepts an empty list', () => {
    expect(parseGigFeed({ gigs: [] })).toEqual([])
  })

  it('skips an unreadable entry but keeps the rest', () => {
    expect(parseGigFeed({ gigs: [{ ...entry, date: '2027-02-30' }, entry] })).toEqual([gig])
  })

  it('throws when nothing is readable, so it is not mistaken for no shows', () => {
    expect(() => parseGigFeed({ gigs: [{ date: 'soon' }] })).toThrow()
    expect(() => parseGigFeed({ error: 'Not found' })).toThrow()
  })
})

describe('fetchGigFeed', () => {
  const ok = () => Response.json({ gigs: [entry] })
  const down = () => new Response('Backend call failure', { status: 500 })

  it('retries once, for a setlists app that is waking up', async () => {
    const fetchMock = vi.fn().mockResolvedValueOnce(down()).mockResolvedValueOnce(ok())
    vi.stubGlobal('fetch', fetchMock)
    expect(await fetchGigFeed('https://feed.test')).toEqual([gig])
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it('rejects after the second failure', async () => {
    const fetchMock = vi.fn().mockImplementation(async () => down())
    vi.stubGlobal('fetch', fetchMock)
    await expect(fetchGigFeed('https://feed.test')).rejects.toThrow('500')
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it('rejects without fetching when no URL is set', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    await expect(fetchGigFeed('')).rejects.toThrow('GIG_FEED_URL')
    expect(fetchMock).not.toHaveBeenCalled()
  })
})

describe('createGigFeed', () => {
  const MINUTE = 60_000
  let clock: number
  const now = () => clock

  beforeEach(() => {
    clock = Date.parse('2027-01-16T17:00:00Z')
  })

  it('reuses the list for five minutes, then refreshes', async () => {
    const load = vi.fn().mockResolvedValue([gig])
    const get = createGigFeed(load, now)
    await get()
    clock += 4 * MINUTE
    expect(await get()).toEqual({ status: 'ok', gigs: [gig] })
    expect(load).toHaveBeenCalledTimes(1)
    clock += MINUTE
    await get()
    expect(load).toHaveBeenCalledTimes(2)
  })

  it('shares one request between simultaneous visitors', async () => {
    const load = vi.fn().mockResolvedValue([gig])
    const get = createGigFeed(load, now)
    await Promise.all([get(), get(), get()])
    expect(load).toHaveBeenCalledTimes(1)
  })

  it('serves the last good list when a refresh fails, and recovers', async () => {
    const later = { ...gig, date: '2027-02-01' }
    const load = vi.fn().mockResolvedValueOnce([gig]).mockRejectedValueOnce(new Error('down')).mockResolvedValue([later])
    const get = createGigFeed(load, now)
    await get()
    clock += 5 * MINUTE
    expect(await get()).toEqual({ status: 'ok', gigs: [gig] })
    clock += MINUTE
    expect(await get()).toEqual({ status: 'ok', gigs: [later] })
  })

  it('is unavailable, not empty, when it has never loaded, and waits a minute between tries', async () => {
    const load = vi.fn().mockRejectedValue(new Error('down'))
    const get = createGigFeed(load, now)
    expect(await get()).toEqual({ status: 'unavailable' })
    await get()
    expect(load).toHaveBeenCalledTimes(1)
    clock += MINUTE
    await get()
    expect(load).toHaveBeenCalledTimes(2)
  })

  it('replaces the list with an empty one when the feed says there are no gigs', async () => {
    const load = vi.fn().mockResolvedValueOnce([gig]).mockResolvedValue([])
    const get = createGigFeed(load, now)
    await get()
    clock += 5 * MINUTE
    expect(await get()).toEqual({ status: 'ok', gigs: [] })
  })

  it('drops a show from a kept list once its day is over in Florida', async () => {
    const load = vi.fn().mockResolvedValueOnce([gig]).mockRejectedValue(new Error('down'))
    const get = createGigFeed(load, now)
    await get()
    clock = Date.parse('2027-01-17T04:59:00Z') // 11:59 PM on the 16th
    expect(await get()).toEqual({ status: 'ok', gigs: [gig] })
    clock = Date.parse('2027-01-17T05:00:00Z')
    expect(await get()).toEqual({ status: 'ok', gigs: [] })
  })
})
