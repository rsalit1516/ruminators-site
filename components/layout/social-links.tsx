import type { SocialLink } from '@/lib/content'
import { cn } from '@/lib/utils'

export function SocialLinks({ links, className }: { links: SocialLink[]; className?: string }) {
  return (
    <ul aria-label="Social" className={cn('m-0 flex list-none flex-wrap gap-x-5 p-0 font-semibold', className)}>
      {links.map((link) => (
        <li key={link.href}>
          <a href={link.href} className="inline-flex min-h-11 items-center" rel="noopener noreferrer" target="_blank">
            {link.label}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
