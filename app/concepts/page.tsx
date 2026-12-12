import Link from 'next/link'
import type { Metadata } from 'next'
import { CowEmblem } from './a/logo'
import { WaveBubble } from './b/logo'
import { Swirl } from './c/logo'

export const metadata: Metadata = { title: 'Design concepts · The Ruminators' }

const concepts = [
  {
    href: '/concepts/a',
    name: 'A · Cosmic Pasture',
    blurb: 'Warm 70s concert poster: cream paper, burnt orange and mustard, chunky groovy lettering, and a cow mascot in shades.',
    swatches: ['bg-[#f4ead5]', 'bg-[#d9622b]', 'bg-[#e0a526]', 'bg-[#2f6f6a]', 'bg-[#4a2e1f]'],
    Emblem: () => <CowEmblem className="size-16" />,
  },
  {
    href: '/concepts/b',
    name: 'B · Night Stage',
    blurb: 'Dark and photo-led, like the band under the lights: bold condensed type, neon pink and cyan, and a thought-bubble emblem made of a sound wave.',
    swatches: ['bg-[#0b0b12]', 'bg-[#ff3d8b]', 'bg-[#3ee6ff]', 'bg-[#7b2cff]', 'bg-[#f5f5f7]'],
    Emblem: () => (
      <span className="inline-flex size-16 items-center justify-center rounded-xl bg-[#0b0b12]">
        <WaveBubble className="size-12" />
      </span>
    ),
  },
  {
    href: '/concepts/c',
    name: 'C · Fresh Pressing',
    blurb: 'Clean and modern: lots of white space, huge lowercase type, black-and-white photos, and a lettering-led logo with a swirl dotting the “i”.',
    swatches: ['bg-[#fafaf7]', 'bg-[#111111]', 'bg-[#2f8f5b]', 'bg-[#f2b632]'],
    Emblem: () => <Swirl className="size-16 text-[#2f8f5b]" />,
  },
]

export default function ConceptsIndex() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Pick a look</h1>
      <p className="mt-3 text-lg text-muted-foreground">
        Three directions for the new Ruminators site. Each one is a full homepage with its own logo. Open them on your phone, then tell us which you like, or which pieces to mix (“A’s colors with C’s layout”).
      </p>
      <ul className="mt-8 space-y-4">
        {concepts.map(({ href, name, blurb, swatches, Emblem }) => (
          <li key={href}>
            <Link href={href} className="flex gap-4 rounded-2xl border p-5 transition hover:border-foreground/40 hover:bg-muted/40">
              <span className="shrink-0">
                <Emblem />
              </span>
              <span className="min-w-0">
                <span className="block text-xl font-semibold">{name}</span>
                <span className="mt-1 block text-muted-foreground">{blurb}</span>
                <span className="mt-3 flex gap-1.5" aria-hidden>
                  {swatches.map((s) => (
                    <span key={s} className={`size-6 rounded-full border border-black/10 ${s}`} />
                  ))}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm text-muted-foreground">
        Gig dates are samples; the real site pulls them from the band’s setlists app. Photos are placeholders from the current site, and better ones are welcome. The logos are starting points, and a designer can refine the winner later.
      </p>
    </main>
  )
}
