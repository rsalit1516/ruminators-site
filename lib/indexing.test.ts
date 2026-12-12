import { describe, it, expect } from 'vitest'
import { isNoIndex, noIndexHeaders, robotsRules } from './indexing'

describe('isNoIndex', () => {
  it('is true only when NOINDEX is "true" (case and whitespace tolerant)', () => {
    expect(isNoIndex({ NOINDEX: 'true' })).toBe(true)
    expect(isNoIndex({ NOINDEX: ' TRUE ' })).toBe(true)
  })

  it('is false when NOINDEX is unset or anything else', () => {
    expect(isNoIndex({})).toBe(false)
    expect(isNoIndex({ NOINDEX: '' })).toBe(false)
    expect(isNoIndex({ NOINDEX: 'false' })).toBe(false)
    expect(isNoIndex({ NOINDEX: '1' })).toBe(false)
  })
})

describe('noIndexHeaders', () => {
  it('adds X-Robots-Tag to every path on staging', () => {
    expect(noIndexHeaders({ NOINDEX: 'true' })).toEqual([
      { source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
    ])
  })

  it('adds nothing on production', () => {
    expect(noIndexHeaders({})).toEqual([])
  })
})

describe('robotsRules', () => {
  it('blocks all crawlers on staging', () => {
    expect(robotsRules({ NOINDEX: 'true' })).toEqual({ userAgent: '*', disallow: '/' })
  })

  it('allows crawlers on production', () => {
    expect(robotsRules({})).toEqual({ userAgent: '*', allow: '/' })
  })
})
