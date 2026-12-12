import { formatGigDate, formatTimeRange } from '@/lib/gig-format'

export type GigCardProps = {
  /** Calendar date, YYYY-MM-DD. */
  date: string
  /** 24-hour HH:mm, as the setlists app stores it. */
  startTime?: string | null
  endTime?: string | null
  venueName: string
  /** e.g. "Boca Raton, FL" */
  place?: string | null
}

/** One upcoming show on a forest card. #9 maps the setlists feed onto these props. */
export function GigCard({ date, startTime, endTime, venueName, place }: GigCardProps) {
  const formatted = formatGigDate(date)
  const time = formatTimeRange(startTime, endTime)
  const label = [formatted?.weekday, time].filter(Boolean).join(' · ')
  return (
    <article className="flex flex-col gap-3 rounded-[18px] bg-forest-card p-[26px] text-foreground">
      {label && <p className="m-0 font-mono text-[13px] tracking-[0.12em] text-coral-soft">{label}</p>}
      <h3 className="m-0 font-display text-[32px] leading-[1.1] font-medium italic">
        <time dateTime={date}>{formatted?.monthDay ?? date}</time>
      </h3>
      <p className="m-0 text-[19px] font-semibold">{venueName}</p>
      {place && <p className="m-0 text-[15px] text-forest-muted">{place}</p>}
    </article>
  )
}
