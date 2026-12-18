import { StaffLines, STAFF_PATHS } from '@/components/decor/staff-lines'
import { PhotoPrint, type PrintTint } from '@/components/photos/photo-print'
import { Accent, Container, SectionHeading } from '@/components/site/section'
import type { HomeCopy, Member } from '@/lib/content'
import { formatPhotoCredits } from '@/lib/photo-credits'
import { cn } from '@/lib/utils'

const PRINTS: { offset: string; rotate: string; tint: PrintTint }[] = [
  { offset: '', rotate: '-rotate-4', tint: 'forest' },
  { offset: 'sm:mt-6', rotate: 'rotate-3', tint: 'slate' },
  { offset: '', rotate: '-rotate-[1.5deg]', tint: 'clay' },
  { offset: 'sm:mt-8', rotate: 'rotate-5', tint: 'olive' },
  { offset: 'sm:mt-2', rotate: '-rotate-[3.5deg]', tint: 'forest' },
]

export function BandMembers({ members, copy }: { members: Member[]; copy: HomeCopy['band'] }) {
  return (
    <section className="relative isolate overflow-hidden pt-2 pb-20 sm:pb-28">
      <StaffLines
        d={STAFF_PATHS.band}
        viewBox="0 0 1440 400"
        lines={3}
        gap={20}
        className="absolute top-[150px] left-0 -z-10 h-[400px] w-full"
      />
      <Container className="flex flex-col gap-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading>
            {copy.heading} <Accent tone="sage">{copy.accent}</Accent>
          </SectionHeading>
          <p className="m-0 max-w-[420px] text-[17px] leading-normal text-muted-foreground">{copy.body}</p>
        </div>
        <ul className="m-0 flex list-none flex-wrap justify-center gap-x-5 gap-y-7 p-0 sm:gap-x-6">
          {members.map((member, i) => {
            const print = PRINTS[i % PRINTS.length]
            const credit = member.photo && formatPhotoCredits([member.photo])
            return (
              <li key={member.name} className={cn('w-[calc(50%-10px)] max-w-[210px] sm:w-[210px]', print.offset)}>
                <PhotoPrint
                  photo={member.photo ?? { alt: member.name }}
                  tint={print.tint}
                  className={print.rotate}
                  frameClassName="aspect-square"
                  sizes="190px"
                  caption={
                    <>
                      <span className="font-display text-lg leading-tight font-bold sm:text-xl">{member.name}</span>
                      <span className="font-mono text-xs tracking-[0.06em] text-print-ink-muted uppercase">
                        {member.instrument}
                      </span>
                      {credit && <span className="mt-1 text-[11px] leading-tight text-print-ink-muted">{credit}</span>}
                    </>
                  }
                />
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
