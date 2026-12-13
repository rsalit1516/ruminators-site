import type { ReactNode } from 'react'
import { GigCard } from '@/components/gigs/gig-card'
import { SocialLinks } from '@/components/layout/social-links'
import type { SocialLink } from '@/lib/content'
import type { GigFeedResult } from '@/lib/gigs/feed'

type GigListProps = {
  result: GigFeedResult
  /** Where to send people when no shows are listed. */
  socialLinks: SocialLink[]
  /** Show at most this many, soonest first. */
  limit?: number
  showAddress?: boolean
}

function Notice({ title, body, children }: { title: string; body?: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col gap-2 rounded-[18px] bg-forest-card p-[26px]">
      <p className="m-0 font-display text-[28px] leading-[1.15] font-medium italic">{title}</p>
      {body && <p className="m-0 text-[17px] text-forest-muted">{body}</p>}
      {children}
    </div>
  )
}

export function GigList({ result, socialLinks, limit, showAddress }: GigListProps) {
  if (result.status === 'unavailable') {
    return (
      <Notice title="We’ve lost our place on the calendar." body="Our show dates won’t load right now. Find them here instead:">
        <SocialLinks links={socialLinks} />
      </Notice>
    )
  }
  if (result.gigs.length === 0) {
    return (
      <Notice title="We’re still chewing on the next dates." body="Follow along to hear about shows first.">
        <SocialLinks links={socialLinks} />
      </Notice>
    )
  }
  return (
    <ul className="m-0 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
      {result.gigs.slice(0, limit).map((gig, i) => (
        <li key={`${gig.date} ${i}`} className="grid">
          <GigCard gig={gig} showAddress={showAddress} />
        </li>
      ))}
    </ul>
  )
}

export function GigListLoading() {
  return <Notice title="Checking the calendar…" />
}
