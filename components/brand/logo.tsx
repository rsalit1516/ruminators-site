import { cn } from '@/lib/utils'

// The one place the logo lives: swap these two components for a professional logo later.
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" className={cn('size-[30px] shrink-0', className)}>
      <circle cx="16" cy="16" r="14" className="stroke-primary" strokeWidth="2.5" />
      <path
        d="M6 19c3 0 4-6 7-6s3 6 6 6 4-6 7-6"
        className="stroke-foreground"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function Wordmark({ className }: { className?: string }) {
  return <span className={cn('font-display font-bold italic', className)}>the Ruminators</span>
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5 text-[26px] text-foreground', className)}>
      <LogoMark />
      <Wordmark />
    </span>
  )
}
