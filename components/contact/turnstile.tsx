'use client'

import { useEffect, useRef, useState } from 'react'
import Script from 'next/script'

type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: { sitekey: string; theme: 'dark'; size: 'flexible' | 'compact' },
  ) => string | undefined
  remove: (widgetId: string) => void
}

declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

const FLEXIBLE_MIN_WIDTH = 300

type TurnstileProps = {
  siteKey: string
  /** Each token works once: a new value here swaps in a fresh widget. */
  resetKey: unknown
}

/** Cloudflare's spam check. Adds a hidden input with the token to the surrounding form. */
export function Turnstile({ siteKey, resetKey }: TurnstileProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!ready || !container || !window.turnstile) return
    const widgetId = window.turnstile.render(container, {
      sitekey: siteKey,
      theme: 'dark',
      size: container.offsetWidth < FLEXIBLE_MIN_WIDTH ? 'compact' : 'flexible',
    })
    return () => {
      if (widgetId) window.turnstile?.remove(widgetId)
    }
  }, [ready, siteKey, resetKey])

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        onReady={() => setReady(true)}
      />
      <div ref={containerRef} className="min-h-[65px]" />
    </>
  )
}
