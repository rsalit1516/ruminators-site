import Link from 'next/link'
import { Logo } from '@/components/brand/logo'
import { SiteNav } from '@/components/layout/site-nav'
import { navItems } from '@/lib/site'

export function SiteHeader() {
  return (
    <header className="relative z-30">
      <a
        href="#main"
        className="sr-only rounded-lg bg-card px-4 py-3 text-foreground focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-5 py-4 sm:px-8 md:py-6">
        <Link href="/" aria-label="The Ruminators, home" className="inline-flex min-h-11 items-center">
          <Logo className="text-[22px] sm:text-[26px]" />
        </Link>
        <SiteNav items={navItems} />
      </div>
    </header>
  )
}
