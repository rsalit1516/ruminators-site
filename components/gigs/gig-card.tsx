import { MapPin } from 'lucide-react'
import { formatAddress, mapUrl } from '@/lib/gigs/address'
import type { Gig } from '@/lib/gigs/feed'
import { formatGigDate, formatTimeRange } from '@/lib/gigs/format'

type GigCardProps = {
  gig: Gig
  /** Show the full address with a map link instead of just the town. */
  showAddress?: boolean
}

/** One upcoming show on a forest card. */
export function GigCard({ gig, showAddress = false }: GigCardProps) {
  const formatted = formatGigDate(gig.date)
  const time = formatTimeRange(gig.startTime, gig.endTime)
  const label = [formatted?.weekday, time].filter(Boolean).join(' · ')
  const map = showAddress ? mapUrl(gig) : null
  return (
    <article className="flex flex-col gap-3 rounded-[18px] bg-forest-card p-[26px] text-foreground">
      {label && <p className="m-0 font-mono text-[13px] tracking-[0.12em] text-coral-soft">{label}</p>}
      <h3 className="m-0 font-display text-[32px] leading-[1.1] font-medium italic">
        <time dateTime={gig.date}>{formatted?.monthDay ?? gig.date}</time>
      </h3>
      <p className="m-0 text-[19px] font-semibold">{gig.venueName}</p>
      {map ? (
        <a
          href={map}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 text-[15px] leading-snug underline-offset-4 hover:underline"
        >
          <MapPin aria-hidden="true" className="size-4 shrink-0" />
          <span>
            {formatAddress(gig)}
            <span className="sr-only"> (map, opens in a new tab)</span>
          </span>
        </a>
      ) : (
        !showAddress && gig.place && <p className="m-0 text-[15px] text-forest-muted">{gig.place}</p>
      )}
    </article>
  )
}
