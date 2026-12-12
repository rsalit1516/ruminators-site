import { Container, SectionHeading } from '@/components/site/section'
import type { Band } from '@/lib/content'

export function BandIntro({ intro }: { intro: Band['intro'] }) {
  return (
    <section>
      <Container className="grid gap-x-14 gap-y-6 py-16 sm:py-24 lg:grid-cols-[2fr_3fr]">
        <SectionHeading>{intro.heading}</SectionHeading>
        <div className="flex max-w-[680px] flex-col gap-5 text-lg leading-relaxed text-pretty text-muted-foreground">
          {intro.paragraphs.map((paragraph) => (
            <p key={paragraph} className="m-0">
              {paragraph}
            </p>
          ))}
        </div>
      </Container>
    </section>
  )
}
