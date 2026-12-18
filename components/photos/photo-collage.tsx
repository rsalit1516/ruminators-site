import { PhotoPrint, type Photo, type PrintTint } from '@/components/photos/photo-print'
import { cn } from '@/lib/utils'

const SMALL = '(max-width: 640px) 41vw, 255px'
const LARGE = '(max-width: 640px) 74vw, 460px'

// Positions are percentages of the box, so the collage scales down intact. DOM order is stacking
// order: the band print sits over the top two, and the bottom three sit over the band print, so
// overlaps fall on guitars and stage floor instead of faces.
const FRAMES: { className: string; tint: PrintTint; sizes: string }[] = [
  { className: 'left-[5%] top-[1%] w-[41%] aspect-[4/5] -rotate-6', tint: 'forest', sizes: SMALL },
  { className: 'right-[5%] top-0 w-[41%] aspect-[4/5] rotate-[5deg]', tint: 'slate', sizes: SMALL },
  { className: 'left-[13%] top-[31%] w-[74%] aspect-[16/10] -rotate-2 shadow-print-lg', tint: 'clay', sizes: LARGE },
  { className: 'left-0 bottom-[2%] w-[34%] aspect-[4/5] rotate-[5deg]', tint: 'olive', sizes: SMALL },
  { className: 'left-[33%] bottom-0 w-[34%] aspect-[4/5] -rotate-2', tint: 'slate', sizes: SMALL },
  { className: 'right-0 bottom-[2%] w-[34%] aspect-[4/5] -rotate-[6deg]', tint: 'forest', sizes: SMALL },
]

const TAPE = [
  'left-[16%] -top-[1%] w-[18%] -rotate-[10deg] bg-tape-amber',
  'right-[16%] -top-[2%] w-[16%] rotate-[8deg] bg-tape-coral',
  'left-[42%] top-[29%] w-[16%] -rotate-[4deg] bg-tape-amber',
]

/** Six taped-on, overlapping prints: the third photo in the middle, the other five around it. */
export function PhotoCollage({ photos, className }: { photos: Photo[]; className?: string }) {
  return (
    <div className={cn('relative mx-auto aspect-[5/6] w-full max-w-[620px]', className)}>
      {FRAMES.map((frame, i) => {
        const photo = photos[i]
        if (!photo) return null
        return (
          <PhotoPrint
            key={i}
            photo={photo}
            tint={frame.tint}
            className={cn('absolute', frame.className)}
            sizes={frame.sizes}
            preload={i === 0}
          />
        )
      })}
      {TAPE.map((tape) => (
        <div key={tape} aria-hidden="true" className={cn('absolute h-[5%]', tape)} />
      ))}
    </div>
  )
}
