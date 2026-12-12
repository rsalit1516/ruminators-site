import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** Content width: 1280px max, 20px side padding on phones, 32px from sm up. */
export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-[1280px] px-5 sm:px-8', className)}>{children}</div>
}

/** Mono, uppercase, tracked label above a heading (e.g. "For fans of the jam · South Florida"). */
export function Kicker({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <p className={cn('m-0 font-mono text-sm tracking-[0.14em] text-sage-soft uppercase', className)}>{children}</p>
  )
}

/** Fraunces section heading. Wrap a phrase in <Accent> for the italic coloured half. */
export function SectionHeading({
  as: Tag = 'h2',
  className,
  children,
}: {
  as?: 'h1' | 'h2' | 'h3'
  className?: string
  children: ReactNode
}) {
  return (
    <Tag
      className={cn(
        'm-0 font-display text-[clamp(38px,4.4vw,52px)] leading-[1.02] font-bold tracking-[-0.02em] text-balance',
        className,
      )}
    >
      {children}
    </Tag>
  )
}

export function Accent({
  tone = 'coral',
  children,
}: {
  tone?: 'coral' | 'sage' | 'tint'
  children: ReactNode
}) {
  const color = { coral: 'text-coral-soft', sage: 'text-sage-soft', tint: 'text-coral-tint' }[tone]
  return <span className={cn('italic', color)}>{children}</span>
}
