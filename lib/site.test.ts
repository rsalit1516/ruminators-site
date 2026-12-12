import { describe, expect, it } from 'vitest'
import { isActivePath } from '@/lib/site'

describe('isActivePath', () => {
  it('matches Home only on the root path', () => {
    expect(isActivePath('/', '/')).toBe(true)
    expect(isActivePath('/events', '/')).toBe(false)
  })

  it('matches a section and its subpages', () => {
    expect(isActivePath('/events', '/events')).toBe(true)
    expect(isActivePath('/events/2027-01-15', '/events')).toBe(true)
  })

  it('does not match a different section that shares a prefix', () => {
    expect(isActivePath('/eventsarchive', '/events')).toBe(false)
  })
})
