import { Wordmark } from '@/components/brand/logo'
import { getSocialLinks } from '@/lib/content'

export async function SiteFooter() {
  const socialLinks = await getSocialLinks()
  return (
    <footer className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-8 text-[15px] text-subtle-foreground sm:px-8">
      <Wordmark className="text-[22px] text-foreground" />
      <ul aria-label="Social" className="m-0 flex list-none flex-wrap gap-x-5 p-0 font-semibold">
        {socialLinks.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="inline-flex min-h-11 items-center" rel="noopener noreferrer" target="_blank">
              {link.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
      <span>© {new Date().getFullYear()} The Ruminators</span>
    </footer>
  )
}
