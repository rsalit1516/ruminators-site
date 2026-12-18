import type { Metadata } from 'next'
import { OrbitRings } from '@/components/decor/orbit-rings'
import { PhotoGallery } from '@/components/events/photo-gallery'
import { UpcomingGigs } from '@/components/gigs/upcoming-gigs'
import { Accent, Container, SectionHeading } from '@/components/site/section'
import { getPhotos } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Events | The Ruminators',
  description:
    'Where to catch The Ruminators next: upcoming classic rock and jam shows across South Florida, with dates, times and venues.',
  path: '/events',
})

export default async function EventsPage() {
  const photos = await getPhotos()
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-forest-line bg-forest-deep">
        <OrbitRings className="absolute -top-44 -right-40 -z-10 size-[560px] opacity-30" />
        <Container className="flex flex-col gap-8 pt-8 pb-16 sm:pt-14 sm:pb-22">
          <SectionHeading as="h1">
            Upcoming <Accent>shows</Accent>
          </SectionHeading>
          <h2 className="sr-only">Dates</h2>
          <UpcomingGigs showAddress />
        </Container>
      </section>
      <section className="pt-16 pb-14 sm:pt-22 sm:pb-22">
        <Container className="flex flex-col gap-10">
          <SectionHeading>
            From past <Accent tone="sage">shows</Accent>
          </SectionHeading>
          <PhotoGallery photos={photos} />
        </Container>
      </section>
    </>
  )
}
