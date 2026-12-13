import { BandIntro } from '@/components/home/band-intro'
import { BandMembers } from '@/components/home/band-members'
import { BookingCta } from '@/components/home/booking-cta'
import { Hero } from '@/components/home/hero'
import { UpcomingShows } from '@/components/home/upcoming-shows'
import { getBand, getHomeCopy, getMembers } from '@/lib/content'

export default async function Home() {
  const [band, copy, members] = await Promise.all([getBand(), getHomeCopy(), getMembers()])
  return (
    <>
      <Hero band={band} copy={copy.hero} />
      <UpcomingShows />
      <BandIntro intro={band.intro} />
      <BandMembers members={members} copy={copy.band} />
      <BookingCta copy={copy.booking} />
    </>
  )
}
