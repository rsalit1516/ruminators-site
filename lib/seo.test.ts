import { describe, it, expect } from 'vitest'
import { pageMetadata, siteUrl, sitemapEntries } from './seo'

describe('siteUrl', () => {
  it('defaults to the band domain', () => {
    expect(siteUrl('')).toEqual(new URL('https://theruminatorsband.com'))
    expect(siteUrl('  ').toString()).toBe('https://theruminatorsband.com/')
  })

  it('keeps only the origin of SITE_URL', () => {
    expect(siteUrl('https://staging.theruminatorsband.com/events/').toString()).toBe(
      'https://staging.theruminatorsband.com/',
    )
  })

  it('allows http for localhost only', () => {
    expect(siteUrl('http://localhost:3000').toString()).toBe('http://localhost:3000/')
    expect(() => siteUrl('http://theruminatorsband.com')).toThrow(/https/)
  })

  it('rejects a value that is not a URL', () => {
    expect(() => siteUrl('theruminatorsband.com')).toThrow(/not a valid URL/)
  })
})

describe('pageMetadata', () => {
  it('sets the title, description, canonical path and Open Graph fields', () => {
    expect(pageMetadata({ title: 'Events | The Ruminators', description: 'Shows.', path: '/events' })).toEqual({
      title: 'Events | The Ruminators',
      description: 'Shows.',
      alternates: { canonical: '/events' },
      openGraph: {
        title: 'Events | The Ruminators',
        description: 'Shows.',
        url: '/events',
        siteName: 'The Ruminators',
        locale: 'en_US',
        type: 'website',
      },
    })
  })
})

describe('sitemapEntries', () => {
  it('lists every page on the site URL', () => {
    const entries = sitemapEntries(new URL('https://staging.theruminatorsband.com'))
    expect(entries.map((e) => e.url)).toEqual([
      'https://staging.theruminatorsband.com/',
      'https://staging.theruminatorsband.com/events',
      'https://staging.theruminatorsband.com/music',
      'https://staging.theruminatorsband.com/contact',
    ])
  })

  it('ranks the home page highest and marks events as changing weekly', () => {
    const entries = sitemapEntries(new URL('https://theruminatorsband.com'))
    expect(entries[0]).toMatchObject({ priority: 1, changeFrequency: 'monthly' })
    expect(entries[1]).toMatchObject({ url: 'https://theruminatorsband.com/events', changeFrequency: 'weekly' })
  })
})
