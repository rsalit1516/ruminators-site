import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { UpcomingShows } from '@/components/home/upcoming-shows'

const socialLinks = [{ label: 'Facebook', href: 'https://example.com/band' }]
const gigs = ['2027-01-16', '2027-01-23', '2027-01-30', '2027-02-06'].map((date, i) => ({
  date,
  venueName: `Venue ${i + 1}`,
}))

describe('UpcomingShows', () => {
  it('shows only the first three gigs', () => {
    render(<UpcomingShows gigs={gigs} socialLinks={socialLinks} />)
    expect(screen.getAllByRole('article')).toHaveLength(3)
    expect(screen.queryByText('Venue 4')).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /Facebook/ })).not.toBeInTheDocument()
  })

  it('points to the social links when there are no gigs', () => {
    render(<UpcomingShows gigs={[]} socialLinks={socialLinks} />)
    expect(screen.queryByRole('article')).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Facebook/ })).toHaveAttribute('href', socialLinks[0].href)
  })

  it('links to the events page either way', () => {
    const { rerender } = render(<UpcomingShows gigs={gigs} socialLinks={socialLinks} />)
    expect(screen.getByRole('link', { name: /All events/ })).toHaveAttribute('href', '/events')
    rerender(<UpcomingShows gigs={[]} socialLinks={socialLinks} />)
    expect(screen.getByRole('link', { name: /All events/ })).toHaveAttribute('href', '/events')
  })
})
