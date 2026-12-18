import { connection } from 'next/server'
import { Suspense } from 'react'
import { GigList, GigListLoading } from '@/components/gigs/gig-list'
import { getSocialLinks } from '@/lib/content'
import { getUpcomingGigs } from '@/lib/gigs/feed'

type UpcomingGigsProps = { limit?: number; showAddress?: boolean }

async function LoadedGigs(props: UpcomingGigsProps) {
  // Keeps the list out of the build: a prebuilt page would show the deploy-time dates, cancelled
  // shows included, to the first visitor after every server restart.
  await connection()
  const [result, socialLinks] = await Promise.all([getUpcomingGigs(), getSocialLinks()])
  return <GigList result={result} socialLinks={socialLinks} {...props} />
}

/** The live gig list. The rest of the page doesn't wait for the feed. */
export function UpcomingGigs(props: UpcomingGigsProps) {
  return (
    <Suspense fallback={<GigListLoading />}>
      <LoadedGigs {...props} />
    </Suspense>
  )
}
