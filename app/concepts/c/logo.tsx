function spiralPath(turns = 2.6, steps = 90, size = 20) {
  const c = size / 2
  const maxR = c - 1.5
  const pts = Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps
    const a = t * turns * 2 * Math.PI
    const r = t * maxR
    return `${(c + r * Math.cos(a)).toFixed(2)} ${(c + r * Math.sin(a)).toFixed(2)}`
  })
  return `M${pts.join(' L')}`
}

const SPIRAL = spiralPath()

export function Swirl({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden fill="none">
      <path d={SPIRAL} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

export function SwirlWordmark({ className }: { className?: string }) {
  return (
    <span className={className} aria-label="the ruminators" role="img">
      <span className="block text-[0.32em] font-medium tracking-[0.2em]" aria-hidden>
        the
      </span>
      <span className="block" aria-hidden>
        rum
        <span className="relative inline-block">
          ı
          <Swirl className="absolute -top-[0.08em] left-1/2 size-[0.34em] -translate-x-1/2 text-[#2f8f5b]" />
        </span>
        nators
      </span>
    </span>
  )
}
