import type { Metadata, MetadataRoute } from 'next'
import { navItems } from './site'

export const SITE_NAME = 'The Ruminators'
export const DEFAULT_SITE_URL = 'https://theruminatorsband.com'

// The deploy workflows set SITE_URL at build time and next.config.ts inlines it, because pages
// rendered on request on Azure don't see build-time variables. Next only replaces the literal
// `process.env.SITE_URL`, so it is read here and nowhere else.
export function siteUrl(value: string | undefined = process.env.SITE_URL): URL {
  const raw = value?.trim()
  if (!raw) return new URL(DEFAULT_SITE_URL)
  let url: URL
  try {
    url = new URL(raw)
  } catch {
    throw new Error(`SITE_URL is not a valid URL: ${raw}`)
  }
  const local = url.hostname === 'localhost' || url.hostname === '127.0.0.1'
  if (url.protocol !== 'https:' && !local) {
    throw new Error(`SITE_URL must use https: ${raw}`)
  }
  return new URL(url.origin)
}

type PageSeo = { title: string; description: string; path: string }

// A page's openGraph replaces the layout's whole openGraph object, so every page repeats the
// shared fields here.
export function pageMetadata({ title, description, path }: PageSeo): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: 'en_US',
      type: 'website',
    },
  }
}

export function sitemapEntries(base: URL = siteUrl()): MetadataRoute.Sitemap {
  return navItems.map(({ href }) => ({
    url: new URL(href, base).toString(),
    changeFrequency: href === '/events' ? 'weekly' : 'monthly',
    priority: href === '/' ? 1 : 0.8,
  }))
}
