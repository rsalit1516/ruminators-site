import Image from 'next/image'
import type { Metadata } from 'next'
import { Fraunces, Shrikhand } from 'next/font/google'
import { BackToConcepts } from '../_shared/back-link'
import { FeaturedVideo } from '../_shared/video'
import { band, formatGigDate, members, nav, sampleGigs, social } from '../_shared/content'
import { CowEmblem } from './logo'

const display = Shrikhand({ weight: '400', subsets: ['latin'], variable: '--font-a-display' })
const body = Fraunces({ subsets: ['latin'], variable: '--font-a-body' })

export const metadata: Metadata = { title: 'Concept A · Cosmic Pasture' }

export default function ConceptA() {
  return (
    <div className={`${display.variable} ${body.variable} concept-a-paper min-h-full bg-[#f4ead5] font-(family-name:--font-a-body) text-[#4a2e1f]`}>
      <header className="border-b-4 border-double border-[#4a2e1f]">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 py-4 sm:flex-row sm:justify-between">
          <a href="#home" className="flex items-center gap-3">
            <CowEmblem className="size-12" />
            <span className="font-(family-name:--font-a-display) text-2xl text-[#d9622b]">The Ruminators</span>
          </a>
          <nav className="flex flex-wrap justify-center gap-1 text-base font-semibold">
            {nav.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="inline-flex min-h-11 items-center rounded-full px-4 hover:bg-[#e0a526]/30">
                {item}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section id="home" className="relative overflow-hidden px-4 py-16 text-center sm:py-24">
        <div className="concept-a-sunburst absolute inset-0 opacity-40" aria-hidden />
        <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-6">
          <CowEmblem className="size-40 drop-shadow-[4px_4px_0_#4a2e1f] sm:size-56" />
          <h1 className="font-(family-name:--font-a-display) text-5xl leading-none text-[#d9622b] drop-shadow-[3px_3px_0_#4a2e1f] sm:text-7xl">
            The Ruminators
          </h1>
          <p className="text-xl italic sm:text-2xl">{band.tagline}</p>
          <a href="#events" className="inline-flex min-h-12 items-center rounded-full border-2 border-[#4a2e1f] bg-[#e0a526] px-6 font-semibold shadow-[4px_4px_0_#4a2e1f] transition hover:translate-y-0.5 hover:shadow-[2px_2px_0_#4a2e1f]">
            Catch a show
          </a>
        </div>
      </section>

      <section className="bg-[#2f6f6a] px-4 py-14 text-[#f4ead5]">
        <div className="mx-auto max-w-3xl space-y-4 text-lg leading-relaxed">
          <h2 className="font-(family-name:--font-a-display) text-3xl text-[#e0a526] sm:text-4xl">{band.welcome}</h2>
          {band.intro.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>
      </section>

      <section id="events" className="px-4 py-14">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-2 text-center font-(family-name:--font-a-display) text-3xl text-[#d9622b] sm:text-4xl">Upcoming shows</h2>
          <p className="mb-8 text-center text-sm opacity-70">Sample dates for the concept</p>
          <ul className="grid gap-4 sm:grid-cols-3">
            {sampleGigs.map((g) => {
              const d = formatGigDate(g.date)
              return (
                <li key={g.date} className="rounded-2xl border-2 border-[#4a2e1f] bg-[#fffaf0] p-5 shadow-[5px_5px_0_#d9622b]">
                  <p className="font-(family-name:--font-a-display) text-3xl text-[#2f6f6a]">
                    {d.month} {d.day}
                  </p>
                  <p className="text-sm uppercase tracking-widest opacity-70">
                    {g.day} · {g.start}–{g.end}
                  </p>
                  <p className="mt-3 text-xl font-semibold">{g.venue}</p>
                  <p>{g.city}</p>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="bg-[#e0a526]/25 px-4 py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-8 text-center font-(family-name:--font-a-display) text-3xl text-[#d9622b] sm:text-4xl">The players</h2>
          <ul className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
            {members.map((m) => (
              <li key={m.name} className="text-center">
                <Image src={m.photo} alt={m.name} width={240} height={240} className="mx-auto aspect-square rounded-full border-4 border-[#4a2e1f] object-cover sepia-[.35]" />
                <p className="mt-3 text-lg font-semibold">{m.name}</p>
                <p className="text-sm italic">{m.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="music" className="px-4 py-14">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-6 font-(family-name:--font-a-display) text-3xl text-[#d9622b] sm:text-4xl">Give it a listen</h2>
          <FeaturedVideo className="overflow-hidden rounded-2xl border-4 border-[#4a2e1f] shadow-[6px_6px_0_#2f6f6a]" />
        </div>
      </section>

      <section id="contact" className="bg-[#d9622b] px-4 py-14 text-center text-[#fffaf0]">
        <div className="mx-auto max-w-2xl space-y-4">
          <h2 className="font-(family-name:--font-a-display) text-3xl sm:text-4xl">Book the herd</h2>
          <p className="text-lg">{band.booking}</p>
          <p className="italic">{band.why}</p>
          <a href="#contact" className="inline-flex min-h-12 items-center rounded-full border-2 border-[#4a2e1f] bg-[#f4ead5] px-6 font-semibold text-[#4a2e1f] shadow-[4px_4px_0_#4a2e1f]">
            Send us a message
          </a>
        </div>
      </section>

      <footer className="px-4 py-8 text-center">
        <ul className="mb-3 flex justify-center gap-2">
          {social.map((s) => (
            <li key={s.label}>
              <a href={s.href} className="inline-flex min-h-11 items-center px-3 font-semibold underline decoration-[#d9622b] decoration-2 underline-offset-4">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="text-sm opacity-70">© The Ruminators Band</p>
      </footer>
      <BackToConcepts />
    </div>
  )
}
