import Image from 'next/image'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export type Photo = {
  /** Path under public/, e.g. /images/members/keys.webp. Without one, a labelled tile shows. */
  src?: string
  alt: string
  /** Placeholder text shown until a photo is supplied. */
  label?: string
}

export type PrintTint = 'forest' | 'slate' | 'clay' | 'olive'

const TINTS: Record<PrintTint, string> = {
  forest: 'bg-tint-forest',
  slate: 'bg-tint-slate',
  clay: 'bg-tint-clay',
  olive: 'bg-tint-olive',
}

type PhotoPrintProps = {
  photo: Photo
  /** Caption on the white print, in dark ink (e.g. a member's name and instrument). */
  caption?: ReactNode
  /** Rotation, position and size classes; the print straightens a little on hover. */
  className?: string
  /** Sizing for the picture area, e.g. aspect-square. Leave empty to fill the print. */
  frameClassName?: string
  tint?: PrintTint
  sizes?: string
  preload?: boolean
}

/** A photo as a white-bordered print: the building block of the collage, band and gallery. */
export function PhotoPrint({
  photo,
  caption,
  className,
  frameClassName,
  tint = 'forest',
  sizes = '(max-width: 640px) 90vw, 320px',
  preload,
}: PhotoPrintProps) {
  return (
    <figure
      className={cn(
        'm-0 flex flex-col gap-2.5 bg-print p-2.5 shadow-print transition-transform duration-300 hover:-translate-y-1 hover:rotate-0 motion-reduce:transition-none',
        className,
      )}
    >
      <div className={cn('relative min-h-0 w-full flex-1 overflow-hidden', TINTS[tint], frameClassName)}>
        {photo.src ? (
          <Image src={photo.src} alt={photo.alt} fill sizes={sizes} preload={preload} className="object-cover" />
        ) : (
          <div role="img" aria-label={photo.alt} className="flex size-full items-center justify-center p-2 text-center text-[15px] text-muted-foreground">
            {photo.label ?? photo.alt}
          </div>
        )}
      </div>
      {caption && <figcaption className="flex flex-col gap-0.5 pb-1 text-center text-print-ink">{caption}</figcaption>}
    </figure>
  )
}
