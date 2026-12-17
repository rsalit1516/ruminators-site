'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import Image from 'next/image'
import { Play } from 'lucide-react'
import { cn } from '@/lib/utils'

type YouTubePlayerProps = {
  /** What plays, for screen readers: "Ophelia", "Latest uploads". */
  title: string
  /** Player URL from lib/youtube, with autoplay on. */
  embedUrl: string
  /** Poster image; without one, `poster` is shown instead. */
  thumbnail?: string
  poster?: ReactNode
  className?: string
}

/**
 * A poster with a play button that loads YouTube's player only when pressed, so the page
 * doesn't download the player (about 1 MB) for visitors who never watch.
 */
export function YouTubePlayer({ title, embedUrl, thumbnail, poster, className }: YouTubePlayerProps) {
  const [playing, setPlaying] = useState(false)
  const frameRef = useRef<HTMLIFrameElement>(null)

  // The button that had focus is gone, so hand focus to the player for keyboard users.
  useEffect(() => {
    if (playing) frameRef.current?.focus()
  }, [playing])

  return (
    <div className={cn('relative aspect-video overflow-hidden rounded-[22px] bg-forest-card', className)}>
      {playing ? (
        <iframe
          ref={frameRef}
          src={embedUrl}
          title={`${title} (YouTube video player)`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 size-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play ${title}`}
          className="group absolute inset-0 flex size-full cursor-pointer items-center justify-center text-foreground focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-ring"
        >
          {thumbnail ? (
            <Image
              src={thumbnail}
              alt=""
              fill
              sizes="(min-width: 1280px) 760px, (min-width: 768px) 60vw, 100vw"
              className="object-cover"
            />
          ) : (
            <span aria-hidden="true" className="absolute inset-0">
              {poster}
            </span>
          )}
          <span className="relative flex size-18 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform group-hover:scale-110 sm:size-20">
            <Play aria-hidden="true" className="ml-1 size-8 fill-current" />
          </span>
        </button>
      )}
    </div>
  )
}
