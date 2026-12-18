import { Wordmark } from '@/components/brand/logo'
import { SocialLinks } from '@/components/layout/social-links'
import { getSocialLinks } from '@/lib/content'

export async function SiteFooter() {
  const socialLinks = await getSocialLinks()
  return (
    <footer className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-8 text-[15px] text-subtle-foreground sm:px-8">
      <Wordmark className="text-[22px] text-foreground" />
      <SocialLinks links={socialLinks} />
      <span>© {new Date().getFullYear()} The Ruminators</span>
    </footer>
  )
}
