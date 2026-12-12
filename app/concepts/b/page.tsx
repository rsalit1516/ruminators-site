import Image from 'next/image'
import type { Metadata } from 'next'
import { Bebas_Neue, Inter } from 'next/font/google'
import { BackToConcepts } from '../_shared/back-link'
import { FeaturedVideo } from '../_shared/video'
import { band, formatGigDate, members, nav, sampleGigs, social } from '../_shared/content'
import { StageWordmark, WaveBubble } from './logo'

const display = Bebas_Neue({ weight: '400', subsets: ['latin'], variable: '--font-b-display' })
const body = Inter({ subsets: ['latin'], variable: '--font-b-body' })

export const metadata: Metadata = { title: 'Concept B · Night Stage' }

export default function ConceptB() {
  return (
    <div className={`${display.variable} ${body.variable} min-h-full bg-[#0b0b12] font-(family-name:--font-b-body) text-[#f5f5f7]`}>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0b0b12]/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2">
          <a href="#home" className="flex items-center gap-2">
            <WaveBubble className="size-10" />
            <span className="font-(family-name:--font-b-display) text-2xl tracking-wider">The Ruminators</span>
          </a>
          <nav className="hidden gap-1 sm:flex">
            {nav.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="inline-flex min-h-11 items-center px-3 text-sm font-medium tracking-wide uppercase text-white/80 hover:text-[#3ee6ff]">
                {item}
              </a>
            ))}
          </nav>
          <a href="#events" className="inline-flex min-h-11 items-center rounded-full bg-[#ff3d8b] px-4 text-sm font-semibold sm:hidden">
            Shows
          </a>
        </div>
      </header>

      <section id="home" className="relative isolate min-h-[75svh] overflow-hidden sm:min-h-[80vh]">
        <div className="absolute inset-0 grid grid-cols-5" aria-hidden>
          {members.map((m) => (
            <Image key={m.name} src={m.photo} alt="" width={480} height={480} priority className="h-full w-full object-cover opacity-60 saturate-150" />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b12] via-[#0b0b12]/60 to-[#0b0b12]/10" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 px-4 pb-10 sm:pb-16">
          <div className="mx-auto max-w-6xl">
            <h1 className="font-(family-name:--font-b-display) text-6xl leading-[0.85] drop-shadow-[0_0_24px_#ff3d8b] sm:text-8xl lg:text-9xl">
              <StageWordmark />
            </h1>
            <p className="mt-3 text-lg tracking-[0.3em] text-[#3ee6ff] uppercase sm:text-xl">{band.tagline}</p>
          </div>
        </div>
      </section>

      <section id="events" className="px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 flex items-end justify-between">
            <h2 className="font-(family-name:--font-b-display) text-4xl tracking-wide sm:text-5xl">Next up</h2>
            <span className="text-xs text-white/50 uppercase">Sample dates</span>
          </div>
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {sampleGigs.map((g) => {
              const d = formatGigDate(g.date)
              return (
                <li key={g.date} className="flex items-center gap-4 py-4 sm:gap-8">
                  <div className="w-16 shrink-0 text-center">
                    <p className="text-xs tracking-widest text-[#ff3d8b] uppercase">{d.month}</p>
                    <p className="font-(family-name:--font-b-display) text-4xl leading-none">{d.day}</p>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-lg font-semibold">{g.venue}</p>
                    <p className="text-sm text-white/60">
                      {g.city} · {g.day} {g.start}–{g.end}
                    </p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="px-4 py-14">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
          <div className="space-y-4 text-lg leading-relaxed text-white/85">
            <h2 className="font-(family-name:--font-b-display) text-4xl tracking-wide text-white sm:text-5xl">{band.welcome}</h2>
            {band.intro.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
          <div id="music">
            <h2 className="mb-4 font-(family-name:--font-b-display) text-4xl tracking-wide sm:text-5xl">Watch</h2>
            <FeaturedVideo className="overflow-hidden rounded-xl ring-1 ring-[#3ee6ff]/40 shadow-[0_0_40px_-10px_#3ee6ff]" />
          </div>
        </div>
      </section>

      <section className="px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-6 font-(family-name:--font-b-display) text-4xl tracking-wide sm:text-5xl">The band</h2>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {members.map((m) => (
              <li key={m.name} className="group relative overflow-hidden rounded-xl">
                <Image src={m.photo} alt={m.name} width={480} height={480} className="aspect-square w-full object-cover transition duration-300 group-hover:scale-105" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-3">
                  <p className="font-semibold">{m.name}</p>
                  <p className="text-xs text-[#3ee6ff]">{m.role}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="contact" className="px-4 py-16">
        <div className="mx-auto max-w-3xl rounded-2xl bg-gradient-to-br from-[#ff3d8b] to-[#7b2cff] p-8 text-center sm:p-12">
          <h2 className="font-(family-name:--font-b-display) text-4xl tracking-wide sm:text-6xl">Book the band</h2>
          <p className="mt-3 text-lg">{band.booking}</p>
          <p className="mt-2 text-white/80">{band.why}</p>
          <a href="#contact" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-white px-6 font-semibold text-[#0b0b12]">
            Get in touch
          </a>
        </div>
      </section>

      <footer className="border-t border-white/10 px-4 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="text-sm text-white/50">© The Ruminators Band</p>
          <ul className="flex gap-1">
            {social.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="inline-flex min-h-11 items-center px-3 text-sm text-white/80 hover:text-[#ff3d8b]">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
      <BackToConcepts />
    </div>
  )
}
