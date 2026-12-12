import Link from 'next/link'
import { OrbitRings } from '@/components/decor/orbit-rings'
import { GigCard, type GigCardProps } from '@/components/gigs/gig-card'
import { SocialLinks } from '@/components/layout/social-links'
import { Container, SectionHeading } from '@/components/site/section'
import type { SocialLink } from '@/lib/content'

const MAX_SHOWS = 3

type UpcomingShowsProps = {
  /** Soonest first; the first three are shown. */
  gigs: GigCardProps[]
  /** Where to send people when no shows are listed. */
  socialLinks: SocialLink[]
}

export function UpcomingShows({ gigs, socialLinks }: UpcomingShowsProps) {
  return (
    <section id="shows" className="relative isolate overflow-hidden border-y border-forest-line bg-forest-deep">
      <OrbitRings className="absolute -top-44 -right-40 -z-10 size-[560px] opacity-30" />
      <Container className="flex flex-col gap-8 py-16 sm:py-22">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <SectionHeading>Where we’ll be</SectionHeading>
          <Link href="/events" className="inline-flex min-h-11 items-center font-semibold">
            All events&nbsp;<span aria-hidden="true">→</span>
          </Link>
        </div>
        {gigs.length > 0 ? (
          <ul className="m-0 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {gigs.slice(0, MAX_SHOWS).map((gig) => (
              <li key={`${gig.date} ${gig.startTime ?? ''} ${gig.venueName}`} className="grid">
                <GigCard {...gig} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex flex-col gap-2 rounded-[18px] bg-forest-card p-[26px]">
            <p className="m-0 font-display text-[28px] leading-[1.15] font-medium italic">We’re still chewing on the next dates.</p>
            <p className="m-0 text-[17px] text-forest-muted">Follow along to hear about shows first.</p>
            <SocialLinks links={socialLinks} />
          </div>
        )}
      </Container>
    </section>
  )
}
