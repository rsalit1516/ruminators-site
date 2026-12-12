'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { isActivePath, type NavItem } from '@/lib/site'
import { cn } from '@/lib/utils'

export function SiteNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  function close({ restoreFocus }: { restoreFocus: boolean }) {
    setOpen(false)
    if (restoreFocus) toggleRef.current?.focus()
  }

  return (
    <nav
      aria-label="Main"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) close({ restoreFocus: true })
      }}
    >
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls="site-nav-list"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex size-11 items-center justify-center rounded-lg border border-input bg-card text-foreground md:hidden"
      >
        {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
        <span className="sr-only">Menu</span>
      </button>
      <ul
        id="site-nav-list"
        data-state={open ? 'open' : 'closed'}
        className={cn(
          'm-0 list-none p-0 text-[15px] font-semibold',
          'max-md:absolute max-md:inset-x-0 max-md:top-full max-md:flex max-md:flex-col max-md:gap-1 max-md:border-y max-md:border-border max-md:bg-card max-md:px-5 max-md:py-3 max-md:shadow-print',
          'max-md:data-[state=closed]:hidden',
          'md:flex md:items-center md:gap-x-7',
        )}
      >
        {items.map((item) => {
          const active = isActivePath(pathname, item.href)
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? 'page' : undefined}
                onClick={() => close({ restoreFocus: false })}
                className={cn(
                  item.emphasis
                    ? buttonVariants({ variant: 'secondary', className: 'max-md:mt-2 max-md:w-full' })
                    : 'flex min-h-11 items-center text-foreground hover:text-coral-soft aria-[current=page]:text-coral-soft',
                )}
              >
                {item.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
