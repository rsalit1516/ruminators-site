import { StaffLines, STAFF_PATHS } from '@/components/decor/staff-lines'
import { Container, Kicker } from '@/components/site/section'

// Placeholder until the Home page story (#8).
export default function Home() {
  return (
    <div className="relative isolate flex flex-1 flex-col">
      <div aria-hidden="true" className="glow-atmosphere absolute inset-0 -z-20" />
      <div aria-hidden="true" className="grain absolute inset-0 -z-20" />
      <StaffLines d={STAFF_PATHS.hero} animate className="absolute inset-0 -z-10 size-full" />
      <Container className="flex flex-col gap-6 pt-10 pb-48 sm:pt-16">
        <Kicker>For fans of the jam · South Florida</Kicker>
        <h1 className="m-0 font-display text-[clamp(60px,8.4vw,124px)] leading-[0.92] font-bold tracking-[-0.03em]">
          The Ruminators
        </h1>
        <p className="m-0 font-display text-[clamp(24px,2.6vw,34px)] leading-tight font-medium text-coral-soft italic">
          A new site is on the way.
        </p>
      </Container>
    </div>
  )
}
