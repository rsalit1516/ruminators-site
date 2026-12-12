import { cn } from '@/lib/utils'

type StaffLinesProps = {
  /** One path in viewBox units; the other lines are copies offset by `gap`. */
  d: string
  viewBox?: string
  lines?: 3 | 5
  gap?: number
  /** Draw the lines in on load (skipped under prefers-reduced-motion). */
  animate?: boolean
  /** On the forest bands the outer lines are cream and the centre line soft coral. */
  tone?: 'night' | 'forest'
  className?: string
}

const TONES = {
  night: { outer: 'stroke-sage opacity-55', center: 'stroke-primary' },
  forest: { outer: 'stroke-foreground', center: 'stroke-coral-soft' },
}

/** A curving music staff, stretched to fill its (absolutely positioned) box. Decorative. */
export function StaffLines({
  d,
  viewBox = '0 0 1440 860',
  lines = 5,
  gap = 14,
  animate = false,
  tone = 'night',
  className,
}: StaffLinesProps) {
  const middle = Math.floor(lines / 2)
  const colors = TONES[tone]
  return (
    <svg
      aria-hidden="true"
      viewBox={viewBox}
      preserveAspectRatio="none"
      fill="none"
      strokeLinecap="round"
      className={cn('pointer-events-none', animate && 'staff-draw', className)}
    >
      {Array.from({ length: lines }, (_, i) => {
        const isCenter = i === middle
        return (
          <path
            key={i}
            d={d}
            pathLength={1}
            transform={`translate(0 ${i * gap})`}
            className={isCenter ? colors.center : colors.outer}
            strokeWidth={isCenter ? 2.4 : 1.4}
            vectorEffect="non-scaling-stroke"
          />
        )
      })}
    </svg>
  )
}

/** Paths from the reference design, in viewBox units. */
export const STAFF_PATHS = {
  hero: 'M-20 760 C 220 760, 360 680, 560 712 S 820 800, 980 600 S 1180 180, 1460 240',
  band: 'M-20 260 C 200 120, 420 320, 720 200 S 1180 80, 1460 220',
  booking: 'M-20 300 C 260 300, 380 120, 620 150 S 980 320, 1160 200 S 1360 60, 1460 80',
}

const NOTES = [
  { position: 'left-[17%] top-[88.6%]', className: 'fill-foreground' },
  { position: 'left-[30%] top-[84.5%]', className: 'fill-primary' },
  { position: 'left-[44%] top-[86.6%]', className: 'fill-foreground' },
  { position: 'left-[56%] top-[90.4%]', className: 'fill-none stroke-foreground', hollow: true },
]

/** Note heads that ride the hero staff; positions are percentages of the hero box. */
export function StaffNotes({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0', className)}>
      {NOTES.map((note) => (
        <svg key={note.position} viewBox="0 0 22 16" className={cn('absolute h-4 w-[22px]', note.position)}>
          <ellipse
            cx="11"
            cy="8"
            rx="9"
            ry="6"
            transform="rotate(-20 11 8)"
            className={note.className}
            strokeWidth={note.hollow ? 2.2 : undefined}
          />
        </svg>
      ))}
    </div>
  )
}
