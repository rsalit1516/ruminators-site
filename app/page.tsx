import { BandIntro } from '@/components/home/band-intro'
import { BandMembers } from '@/components/home/band-members'
import { BookingCta } from '@/components/home/booking-cta'
import { Hero } from '@/components/home/hero'
import { UpcomingShows } from '@/components/home/upcoming-shows'
import { getBand, getHomeCopy, getMembers, getSocialLinks } from '@/lib/content'

export default async function Home() {
  const [band, copy, members, socialLinks] = await Promise.all([
    getBand(),
    getHomeCopy(),
    getMembers(),
    getSocialLinks(),
  ])
  return (
    <>
      <Hero band={band} copy={copy.hero} />
      {/* #9 passes the setlists feed here; until then the strip shows its empty state. */}
      <UpcomingShows gigs={[]} socialLinks={socialLinks} />
      <BandIntro intro={band.intro} />
      <BandMembers members={members} copy={copy.band} />
      <BookingCta copy={copy.booking} />
    </>
  )
}
