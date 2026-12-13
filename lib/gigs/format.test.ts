import { describe, expect, it } from 'vitest'
import { formatClockTime, formatGigDate, formatTimeRange } from '@/lib/gigs/format'

describe('formatGigDate', () => {
  it('formats a calendar date as weekday and month-day', () => {
    expect(formatGigDate('2027-01-16')).toEqual({ weekday: 'SAT', monthDay: 'January 16' })
  })

  it('does not shift the day across timezones', () => {
    expect(formatGigDate('2027-03-01')).toEqual({ weekday: 'MON', monthDay: 'March 1' })
  })

  it('returns null for malformed or impossible dates', () => {
    expect(formatGigDate('2027-1-16')).toBeNull()
    expect(formatGigDate('2027-02-30')).toBeNull()
    expect(formatGigDate('')).toBeNull()
  })
})

describe('formatClockTime', () => {
  it('drops :00 and adds AM/PM', () => {
    expect(formatClockTime('19:00')).toBe('7 PM')
    expect(formatClockTime('19:30')).toBe('7:30 PM')
  })

  it('handles midnight and noon', () => {
    expect(formatClockTime('00:00')).toBe('12 AM')
    expect(formatClockTime('12:00')).toBe('12 PM')
  })

  it('returns null for missing or malformed times', () => {
    expect(formatClockTime(null)).toBeNull()
    expect(formatClockTime(undefined)).toBeNull()
    expect(formatClockTime('7pm')).toBeNull()
    expect(formatClockTime('24:00')).toBeNull()
  })
})

describe('formatTimeRange', () => {
  it('shares the suffix when both ends are on the same side of noon', () => {
    expect(formatTimeRange('19:00', '23:00')).toBe('7 – 11 PM')
  })

  it('keeps both suffixes when the range crosses noon', () => {
    expect(formatTimeRange('11:00', '14:30')).toBe('11 AM – 2:30 PM')
  })

  it('falls back to the start time alone', () => {
    expect(formatTimeRange('20:00', null)).toBe('8 PM')
    expect(formatTimeRange('20:00', 'late')).toBe('8 PM')
  })

  it('returns null without a usable start time', () => {
    expect(formatTimeRange(null, '23:00')).toBeNull()
  })
})
