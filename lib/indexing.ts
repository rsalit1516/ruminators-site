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

export function robotsRules(env: Env = process.env) {
  return isNoIndex(env)
    ? { userAgent: '*', disallow: '/' }
    : { userAgent: '*', allow: '/' }
}
