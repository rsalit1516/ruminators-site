import { describe, it, expect } from 'vitest'
import { formatGigDate, members, sampleGigs } from './content'

describe('formatGigDate', () => {
  it('returns the short month and day without timezone drift', () => {
    expect(formatGigDate('2027-01-01')).toEqual({ month: 'Jan', day: 1 })
    expect(formatGigDate('2027-12-31')).toEqual({ month: 'Dec', day: 31 })
  })
})

describe('concept content', () => {
  it('lists all five members with a photo each', () => {
    expect(members).toHaveLength(5)
    for (const m of members) expect(m.photo).toMatch(/^\/concepts\/members\/.+\.webp$/)
  })

  it('keeps sample gigs in date order', () => {
    const dates = sampleGigs.map((g) => g.date)
    expect([...dates].sort()).toEqual(dates)
  })
})
