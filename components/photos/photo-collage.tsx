import { PhotoPrint, type Photo, type PrintTint } from '@/components/photos/photo-print'
import { cn } from '@/lib/utils'

// Positions are percentages of a square box, so the collage scales down intact. DOM order is
// stacking order: the crowd print sits over the top two, keys and drums over the crowd.
const FRAMES: { className: string; tint: PrintTint }[] = [
  { className: 'left-[4%] top-[6%] w-1/2 aspect-[4/5] -rotate-6', tint: 'forest' },
  { className: 'right-[2%] top-0 w-[44%] aspect-square rotate-[4.5deg]', tint: 'slate' },
  { className: 'left-[34%] top-[40%] w-[46%] aspect-[4/3] -rotate-2 shadow-print-lg', tint: 'clay' },
  { className: 'left-0 bottom-[4%] w-[38%] aspect-square rotate-[5deg]', tint: 'olive' },
  { className: 'right-0 bottom-0 w-[34%] aspect-[3/4] -rotate-[7deg]', tint: 'forest' },
]

const TAPE = [
  'left-[20%] top-[3%] w-[18%] -rotate-[10deg] bg-tape-amber',
  'right-[14%] -top-[2%] w-[16%] rotate-[8deg] bg-tape-coral',
  'left-[50%] top-[37%] w-[16%] -rotate-[4deg] bg-tape-amber',
]

/** Five prints scattered and overlapping, held on with tape. Takes the first five photos. */
export function PhotoCollage({ photos, className }: { photos: Photo[]; className?: string }) {
  return (
    <div className={cn('relative mx-auto aspect-square w-full max-w-[620px]', className)}>
      {FRAMES.map((frame, i) => {
        const photo = photos[i]
        if (!photo) return null
        return (
          <PhotoPrint
            key={i}
            photo={photo}
            tint={frame.tint}
            className={cn('absolute', frame.className)}
            sizes="(max-width: 640px) 50vw, 310px"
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
