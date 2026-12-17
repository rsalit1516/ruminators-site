import type { Metadata } from 'next'
import { OrbitRings } from '@/components/decor/orbit-rings'
import { YouTubePlayer } from '@/components/music/youtube-player'
import { Accent, Container, SectionHeading } from '@/components/site/section'
import { buttonVariants } from '@/components/ui/button'
import { getSocialLinks, getVideos } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'
import { playlistEmbedUrl, subscribeUrl, thumbnailUrl, videoEmbedUrl } from '@/lib/youtube'

export const metadata: Metadata = pageMetadata({
  title: 'Music | The Ruminators',
  description:
    'Watch The Ruminators play: live videos of classic rock covers and long jams from the band’s YouTube channel.',
  path: '/music',
})

export default async function MusicPage() {
  const [videos, links] = await Promise.all([getVideos(), getSocialLinks()])
  const channel = links.find((link) => link.label === 'YouTube')?.href
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-forest-line bg-forest-deep">
        <OrbitRings className="absolute -top-44 -right-40 -z-10 size-[560px] opacity-30" />
        <Container className="flex flex-col gap-8 pt-8 pb-16 sm:pt-14 sm:pb-22">
          <SectionHeading as="h1">
            Watch the <Accent>jams</Accent>
          </SectionHeading>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <figure className="m-0 flex flex-col gap-3">
              <YouTubePlayer
                title={videos.featured.title}
                embedUrl={videoEmbedUrl(videos.featured.id)}
                thumbnail={thumbnailUrl(videos.featured.id)}
              />
              <figcaption className="text-[19px] font-semibold">{videos.featured.title}</figcaption>
            </figure>
            {channel && (
              <div className="flex flex-col justify-center gap-4 rounded-[22px] border border-border bg-card p-7 sm:p-[38px]">
                <h2 className="m-0 font-display text-[clamp(30px,3vw,38px)] leading-[1.05] font-bold tracking-[-0.02em]">
                  Never miss <Accent>a jam</Accent>
                </h2>
                <p className="m-0 text-base leading-[1.55] text-forest-muted">{videos.subscribe}</p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={subscribeUrl(channel)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({ size: 'lg' })}
                  >
                    Subscribe on YouTube<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  <a
                    href={channel}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({ size: 'lg', variant: 'outline' })}
                  >
                    Visit the channel<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </Container>
      </section>
      <section className="pt-16 pb-14 sm:pt-22 sm:pb-22">
        <Container className="flex flex-col gap-6">
          <SectionHeading>
            Latest from <Accent tone="sage">the channel</Accent>
          </SectionHeading>
          <p className="m-0 max-w-[620px] text-[19px] leading-normal text-muted-foreground">
            Newest first. Press play to run through everything we’ve posted.
          </p>
          <YouTubePlayer
            title="Latest uploads"
            embedUrl={playlistEmbedUrl(videos.playlistId)}
            className="max-w-[960px]"
            poster={
              <>
                <OrbitRings className="absolute -bottom-40 -left-24 size-[480px] opacity-25" />
                <span className="absolute top-6 left-6 font-mono text-sm tracking-[0.14em] text-sage-soft uppercase sm:top-8 sm:left-8">
                  Latest uploads
                </span>
              </>
            }
          />
        </Container>
      </section>
    </>
  )
}
