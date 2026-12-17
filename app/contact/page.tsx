import type { Metadata } from 'next'
import { ContactForm } from '@/components/contact/contact-form'
import { OrbitRings } from '@/components/decor/orbit-rings'
import { SocialLinks } from '@/components/layout/social-links'
import { Container, SectionHeading } from '@/components/site/section'
import { getContactCopy, getSocialLinks } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Contact | The Ruminators',
  description:
    'Book The Ruminators for a private event, house or block party, or charity fundraiser in South Florida, or just say hello.',
  path: '/contact',
})

export default async function ContactPage() {
  const [copy, socialLinks] = await Promise.all([getContactCopy(), getSocialLinks()])
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim()
  return (
    <section className="relative isolate flex-1 overflow-hidden">
      <OrbitRings className="absolute -bottom-52 -left-52 -z-10 size-[560px] opacity-15" />
      <Container className="grid gap-x-14 gap-y-10 pt-8 pb-20 sm:pt-14 sm:pb-28 lg:grid-cols-2">
        <div className="flex flex-col gap-5 text-lg leading-relaxed text-pretty text-muted-foreground">
          <SectionHeading as="h1" className="text-foreground">
            {copy.heading}
          </SectionHeading>
          <p className="m-0">{copy.body}</p>
          <p className="m-0">{copy.booking}</p>
          <p className="m-0 font-display text-2xl leading-snug text-coral-soft italic">{copy.aside}</p>
          <SocialLinks links={socialLinks} />
        </div>
        <div className="self-start sm:rounded-[22px] sm:border sm:border-border sm:bg-card sm:p-9">
          {siteKey ? (
            <ContactForm turnstileSiteKey={siteKey} />
          ) : (
            <p className="m-0 text-lg text-muted-foreground">
              Our contact form isn’t ready yet. Message us on Facebook or Instagram instead.
            </p>
          )}
        </div>
      </Container>
    </section>
  )
}
