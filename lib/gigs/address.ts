import type { Gig } from '@/lib/gigs/feed'

type Address = Pick<Gig, 'venueName' | 'streetAddress' | 'place' | 'postalCode'>

/** "2901 N Federal Hwy, Boca Raton, FL 33431", or null when the feed has no address. */
export function formatAddress({ streetAddress, place, postalCode }: Address): string | null {
  const locality = [place, postalCode].filter(Boolean).join(' ')
  return [streetAddress, locality].filter(Boolean).join(', ') || null
}

/** A Google Maps search for the venue; null without an address, since a name alone could match anywhere. */
export function mapUrl(gig: Address): string | null {
  const address = formatAddress(gig)
  if (!address) return null
  return `https://www.google.com/maps/search/?${new URLSearchParams({ api: '1', query: `${gig.venueName}, ${address}` })}`
}
