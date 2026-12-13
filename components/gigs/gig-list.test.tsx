import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { GigList } from '@/components/gigs/gig-list'
import type { Gig, GigFeedResult } from '@/lib/gigs/feed'

const socialLinks = [{ label: 'Facebook', href: 'https://example.com/band' }]
const gigs = ['2027-01-16', '2027-01-23', '2027-01-30', '2027-02-06'].map((date, i): Gig => ({
  date,
  startTime: '19:00',
  endTime: null,
  venueName: `Venue ${i + 1}`,
  streetAddress: '1 Main St',
  place: 'Davie, FL',
  postalCode: '33314',
}))
const ok = (list: Gig[]): GigFeedResult => ({ status: 'ok', gigs: list })

describe('GigList', () => {
  it('shows every gig, or only the first few when limited', () => {
    const { rerender } = render(<GigList result={ok(gigs)} socialLinks={socialLinks} />)
    expect(screen.getAllByRole('article')).toHaveLength(4)
    rerender(<GigList result={ok(gigs)} socialLinks={socialLinks} limit={3} />)
    expect(screen.getAllByRole('article')).toHaveLength(3)
    expect(screen.queryByText('Venue 4')).not.toBeInTheDocument()
  })

  it('links the address to a map only when asked to show it', () => {
    const { rerender } = render(<GigList result={ok([gigs[0]])} socialLinks={socialLinks} />)
    expect(screen.getByText('Davie, FL')).toBeInTheDocument()
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
    rerender(<GigList result={ok([gigs[0]])} socialLinks={socialLinks} showAddress />)
    expect(screen.getByRole('link', { name: /1 Main St, Davie, FL 33314/ })).toHaveAttribute(
      'href',
      expect.stringContaining('google.com/maps'),
    )
  })

  it('points to the social links when there are no gigs', () => {
    render(<GigList result={ok([])} socialLinks={socialLinks} />)
    expect(screen.getByText(/still chewing/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Facebook/ })).toHaveAttribute('href', socialLinks[0].href)
  })

  it('does not claim there are no shows when the feed is unavailable', () => {
    render(<GigList result={{ status: 'unavailable' }} socialLinks={socialLinks} />)
    expect(screen.queryByText(/still chewing/)).not.toBeInTheDocument()
    expect(screen.getByText(/won’t load right now/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Facebook/ })).toBeInTheDocument()
  })
})
