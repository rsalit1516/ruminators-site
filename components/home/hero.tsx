import Link from 'next/link'
import { StaffLines, StaffNotes, STAFF_PATHS } from '@/components/decor/staff-lines'
import { PhotoCollage } from '@/components/photos/photo-collage'
import { Container, Kicker } from '@/components/site/section'
import { buttonVariants } from '@/components/ui/button'
import type { Band, HomeCopy } from '@/lib/content'
import { formatPhotoCredits } from '@/lib/photo-credits'
import { cn } from '@/lib/utils'

// Below lg the text stacks above the collage, so the staff starts lower to stay clear of it.
// The lines and notes share this box to stay aligned.
const STAFF_BOX = 'inset-x-0 top-auto bottom-0 h-[70%] lg:h-full'

export function Hero({ band, copy }: { band: Band; copy: HomeCopy['hero'] }) {
  const credits = formatPhotoCredits(copy.collage)
  return (
    <section className="relative isolate">
      <div aria-hidden="true" className="glow-atmosphere absolute inset-0 -z-20" />
      <div aria-hidden="true" className="grain absolute inset-0 -z-20" />
      <StaffLines d={STAFF_PATHS.hero} animate className={cn('absolute -z-10 w-full', STAFF_BOX)} />
      <StaffNotes className={cn('-z-10', STAFF_BOX)} />
      <Container className="grid items-center gap-10 pt-6 pb-30 sm:pt-10 sm:pb-50 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <Kicker>
            {band.tagline} · {band.region}
          </Kicker>
          <h1 className="m-0 font-display text-[clamp(44px,15.5vw,60px)] leading-[0.92] font-bold tracking-[-0.03em] sm:text-[clamp(60px,8.4vw,124px)]">
            {band.name}
          </h1>
          <p className="m-0 font-display text-[clamp(24px,2.6vw,34px)] leading-tight font-medium text-coral-soft italic">
            {copy.subline}
          </p>
          <p className="m-0 max-w-[520px] text-lg leading-relaxed text-pretty text-muted-foreground">{copy.body}</p>
          <div className="mt-1 flex flex-wrap gap-3">
            <Link href="/contact" className={buttonVariants({ size: 'lg' })}>
              Book the band
            </Link>
            <a href="#shows" className={buttonVariants({ variant: 'outline', size: 'lg' })}>
              Upcoming shows
            </a>
          </div>
        </div>
        <div className="flex flex-col gap-5">
          <PhotoCollage photos={copy.collage} />
          {credits && (
            <p className="m-0 self-center rounded-full bg-background px-3 py-1 text-center text-[13px] text-muted-foreground">
              {credits}
            </p>
          )}
        </div>
      </Container>
    </section>
  )
}
