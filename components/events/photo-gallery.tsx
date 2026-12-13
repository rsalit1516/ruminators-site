import Image from 'next/image'
import type { GalleryPhoto } from '@/lib/content'
import { formatPhotoCredits } from '@/lib/photo-credits'

/** Every photo as a print at its own shape: cropping could cut off a photographer's signature. */
export function PhotoGallery({ photos }: { photos: GalleryPhoto[] }) {
  return (
    <ul className="m-0 list-none gap-6 p-0 sm:columns-2 lg:columns-3">
      {photos.map((photo) => {
        const credit = formatPhotoCredits([photo])
        return (
          <li key={photo.id} className="mb-6 break-inside-avoid">
            <figure className="m-0 bg-print p-2.5 shadow-print">
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 390px"
                className="h-auto w-full"
              />
              {credit && <figcaption className="pt-2 text-center text-[13px] text-print-ink-muted">{credit}</figcaption>}
            </figure>
          </li>
        )
      })}
    </ul>
  )
}
