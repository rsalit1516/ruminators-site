import Link from 'next/link'
import { StaffLines, STAFF_PATHS } from '@/components/decor/staff-lines'
import { Accent, Container, SectionHeading } from '@/components/site/section'
import { buttonVariants } from '@/components/ui/button'
import type { HomeCopy } from '@/lib/content'

export function BookingCta({ copy }: { copy: HomeCopy['booking'] }) {
  return (
    <section className="relative isolate overflow-hidden bg-forest">
      <StaffLines
        d={STAFF_PATHS.booking}
        viewBox="0 0 1440 360"
        lines={3}
        tone="forest"
        className="absolute inset-0 -z-10 size-full opacity-20 sm:opacity-45"
      />
      <Container className="flex flex-col items-center gap-[22px] py-20 text-center sm:py-26">
        <SectionHeading className="text-[clamp(42px,5.2vw,70px)] leading-[1.02]">
          {copy.heading} <Accent tone="tint">{copy.accent}</Accent>
        </SectionHeading>
        <p className="m-0 max-w-[620px] text-[19px] leading-normal text-forest-text">{copy.body}</p>
        <Link href="/contact" className={buttonVariants({ size: 'lg' })}>
          Send a booking request
        </Link>
      </Container>
    </section>
  )
}
