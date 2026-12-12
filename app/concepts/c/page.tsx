import Image from 'next/image'
import type { Metadata } from 'next'
import { Space_Grotesk } from 'next/font/google'
import { BackToConcepts } from '../_shared/back-link'
import { FeaturedVideo } from '../_shared/video'
import { band, formatGigDate, members, nav, sampleGigs, social } from '../_shared/content'
import { Swirl, SwirlWordmark } from './logo'

const grotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-c' })

export const metadata: Metadata = { title: 'Concept C · Fresh Pressing' }

export default function ConceptC() {
  return (
    <div className={`${grotesk.variable} min-h-full bg-[#fafaf7] font-(family-name:--font-c) text-[#111111]`}>
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4">
        <a href="#home" className="flex items-center gap-2 text-lg font-bold whitespace-nowrap lowercase">
          <Swirl className="size-6 text-[#2f8f5b]" />
          the ruminators
        </a>
        <nav className="flex gap-0.5 text-sm sm:gap-2">
          {nav.slice(1).map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="inline-flex min-h-11 items-center px-2 font-medium lowercase hover:underline sm:px-3">
              {item}
            </a>
          ))}
        </nav>
      </header>

      <section id="home" className="mx-auto max-w-6xl px-4 pt-8 pb-12 sm:pt-16">
        <h1 className="text-[16vw] leading-[0.82] font-bold tracking-tight whitespace-nowrap lowercase sm:text-[9rem] lg:text-[11rem]">
          <SwirlWordmark />
        </h1>
        <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-md text-xl sm:text-2xl">
            South Florida classic rock &amp; jam, <span className="bg-[#f2b632] px-1">{band.tagline}</span>.
          </p>
          <a href="#events" className="inline-flex min-h-12 items-center self-start rounded-full bg-[#111111] px-6 font-medium text-white hover:bg-[#2f8f5b] sm:self-auto">
            See upcoming shows →
          </a>
        </div>
      </section>

      <section aria-label="The band" className="mx-auto max-w-6xl px-4">
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {members.map((m, i) => (
            <li key={m.name} className={i === 0 ? 'col-span-2 sm:col-span-1' : ''}>
              <Image src={m.photo} alt={m.name} width={480} height={480} className="aspect-square w-full rounded-lg object-cover grayscale transition hover:grayscale-0" />
              <p className="mt-2 font-semibold">{m.name}</p>
              <p className="text-sm text-black/60">{m.role}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:grid-cols-[1fr_2fr]">
        <h2 className="text-3xl font-bold sm:text-4xl">{band.welcome.toLowerCase()}</h2>
        <div className="space-y-4 text-lg leading-relaxed text-black/80">
          {band.intro.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>
      </section>

      <section id="events" className="bg-[#111111] py-16 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-8 flex items-baseline justify-between">
            <h2 className="text-3xl font-bold sm:text-4xl">upcoming shows</h2>
            <span className="text-xs text-white/50">sample dates</span>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-xl bg-white/15 sm:grid-cols-3">
            {sampleGigs.map((g) => {
              const d = formatGigDate(g.date)
              return (
                <li key={g.date} className="bg-[#111111] p-6">
                  <p className="text-5xl font-bold text-[#f2b632]">
                    {d.month.toLowerCase()} {d.day}
                  </p>
                  <p className="mt-4 text-xl font-semibold">{g.venue}</p>
                  <p className="text-white/60">{g.city}</p>
                  <p className="mt-1 text-sm text-white/60">
                    {g.day.toLowerCase()} · {g.start}–{g.end}
                  </p>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section id="music" className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="mb-6 text-3xl font-bold sm:text-4xl">listen</h2>
        <FeaturedVideo className="overflow-hidden rounded-xl" />
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-4 pb-16">
        <div className="rounded-2xl bg-[#2f8f5b] p-8 text-white sm:p-12">
          <h2 className="text-3xl font-bold sm:text-5xl">book us.</h2>
          <p className="mt-4 max-w-2xl text-lg">{band.booking}</p>
          <p className="mt-2 text-white/80">{band.why}</p>
          <a href="#contact" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-white px-6 font-medium text-[#111111]">
            send a message →
          </a>
        </div>
      </section>

      <footer className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-black/10 px-4 py-8 sm:flex-row">
        <p className="text-sm text-black/50">© the ruminators band</p>
        <ul className="flex gap-1">
          {social.map((s) => (
            <li key={s.label}>
              <a href={s.href} className="inline-flex min-h-11 items-center px-3 text-sm lowercase hover:underline">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </footer>
      <BackToConcepts />
    </div>
  )
}
