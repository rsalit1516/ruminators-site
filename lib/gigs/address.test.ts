import { describe, expect, it } from 'vitest'
import { formatAddress, mapUrl } from '@/lib/gigs/address'

const venue = {
  venueName: 'Salt & Lime',
  streetAddress: '2901 N Federal Hwy',
  place: 'Boca Raton, FL',
  postalCode: '33431',
}
const none = { streetAddress: null, place: null, postalCode: null }

describe('formatAddress', () => {
  it('joins the parts it has', () => {
    expect(formatAddress(venue)).toBe('2901 N Federal Hwy, Boca Raton, FL 33431')
    expect(formatAddress({ ...venue, streetAddress: null })).toBe('Boca Raton, FL 33431')
    expect(formatAddress({ ...venue, ...none, streetAddress: '1 Main St, Davie, FL' })).toBe('1 Main St, Davie, FL')
    expect(formatAddress({ ...venue, ...none })).toBeNull()
  })
})

describe('mapUrl', () => {
  it('searches for the venue name and address, safely encoded', () => {
    const url = new URL(mapUrl(venue)!)
    expect(url.origin + url.pathname).toBe('https://www.google.com/maps/search/')
    expect(url.searchParams.get('api')).toBe('1')
    expect(url.searchParams.get('query')).toBe('Salt & Lime, 2901 N Federal Hwy, Boca Raton, FL 33431')
  })

  it('is null without an address', () => {
    expect(mapUrl({ ...venue, ...none })).toBeNull()
  })
})
