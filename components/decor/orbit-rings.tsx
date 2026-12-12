import { cn } from '@/lib/utils'

/** Loose concentric ellipses, used faintly in a corner of the forest bands. Decorative. */
export function OrbitRings({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 600"
      fill="none"
      strokeWidth="1.4"
      className={cn('pointer-events-none stroke-foreground', className)}
    >
      <ellipse cx="300" cy="300" rx="140" ry="126" transform="rotate(10 300 300)" />
      <ellipse cx="300" cy="300" rx="190" ry="168" transform="rotate(-18 300 300)" />
      <ellipse cx="300" cy="300" rx="240" ry="214" transform="rotate(28 300 300)" />
      <ellipse cx="300" cy="300" rx="286" ry="252" transform="rotate(-8 300 300)" />
    </svg>
  )
}
