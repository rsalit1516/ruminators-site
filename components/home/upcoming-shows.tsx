import Link from 'next/link'
import { OrbitRings } from '@/components/decor/orbit-rings'
import { UpcomingGigs } from '@/components/gigs/upcoming-gigs'
import { Container, SectionHeading } from '@/components/site/section'

const MAX_SHOWS = 3

export function UpcomingShows() {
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
        <UpcomingGigs limit={MAX_SHOWS} />
      </Container>
    </section>
  )
}
