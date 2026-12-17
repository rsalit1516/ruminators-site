import type { MetadataRoute } from 'next'
import { siteUrl } from './seo'

type Env = Record<string, string | undefined>

export function isNoIndex(env: Env = process.env): boolean {
  return env.NOINDEX?.trim().toLowerCase() === 'true'
}

export function noIndexHeaders(env: Env = process.env) {
  if (!isNoIndex(env)) return []
  return [
    {
      source: '/:path*',
      headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
    },
  ]
}

export function robotsConfig(env: Env = process.env): MetadataRoute.Robots {
  if (isNoIndex(env)) return { rules: { userAgent: '*', disallow: '/' } }
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: new URL('/sitemap.xml', siteUrl(env.SITE_URL)).toString(),
  }
}
