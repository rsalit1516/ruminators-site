import { describe, it, expect } from 'vitest'
import { isNoIndex, noIndexHeaders, robotsConfig } from './indexing'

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

describe('robotsConfig', () => {
  it('blocks all crawlers on staging and lists no sitemap', () => {
    expect(robotsConfig({ NOINDEX: 'true' })).toEqual({ rules: { userAgent: '*', disallow: '/' } })
  })

  it('allows crawlers on production and points to the sitemap on the site URL', () => {
    expect(robotsConfig({ SITE_URL: 'https://example.azurestaticapps.net' })).toEqual({
      rules: { userAgent: '*', allow: '/' },
      sitemap: 'https://example.azurestaticapps.net/sitemap.xml',
    })
  })

  it('uses the band domain when SITE_URL is unset', () => {
    expect(robotsConfig({}).sitemap).toBe('https://theruminatorsband.com/sitemap.xml')
  })
})
