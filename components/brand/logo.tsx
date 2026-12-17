import { cn } from '@/lib/utils'

// The one place the logo lives: swap these components for a professional logo later. The app
// icons (app/icon.tsx, app/apple-icon.tsx) draw LogoIconArt, so they follow automatically.
const RING = { cx: 16, cy: 16, r: 14 }
const WAVE = 'M6 19c3 0 4-6 7-6s3 6 6 6 4-6 7-6'

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" className={cn('size-[30px] shrink-0', className)}>
      <circle {...RING} className="stroke-primary" strokeWidth="2.5" />
      <path d={WAVE} className="stroke-foreground" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

// For generated images, which can't use CSS classes: the mark on the site background, with the
// theme colours (--background, --primary, --foreground) written out. Apple icons are square:
// iOS rounds the corners itself.
export function LogoIconArt({ size, square = false }: { size: number; square?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="-4 -4 40 40" fill="none">
      <rect x="-4" y="-4" width="40" height="40" rx={square ? 0 : 9} fill="#12161f" />
      <circle {...RING} stroke="#c8635d" strokeWidth="2.5" />
      <path d={WAVE} stroke="#eeebe4" strokeWidth="2.5" strokeLinecap="round" />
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
