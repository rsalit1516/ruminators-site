import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { Container, Kicker, SectionHeading } from '@/components/site/section'

export default function NotFound() {
  return (
    <Container className="flex flex-1 flex-col items-start gap-6 py-24">
      <Kicker>404</Kicker>
      <SectionHeading as="h1">This song isn&apos;t on the setlist.</SectionHeading>
      <p className="m-0 max-w-[520px] text-lg leading-relaxed text-muted-foreground">
        The page you&apos;re after doesn&apos;t exist, or isn&apos;t built yet.
      </p>
      <Link href="/" className={buttonVariants({ size: 'lg' })}>
        Back to the home page
      </Link>
    </Container>
  )
}
