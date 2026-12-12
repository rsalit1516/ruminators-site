import type { BandMember, CollagePhoto, PublicGig, PublishedSetlist } from "@/types/site";
import { PhotoCollage } from "./PhotoCollage";
import { SetlistRoute } from "./SetlistRoute";
import { BandPrints } from "./BandPrints";
import { StaffLines, StaffNotes, STAFF_PATHS } from "./StaffLines";

const container = "mx-auto max-w-[1280px] px-5 sm:px-8";
const h2 = "m-0 font-display text-[clamp(38px,4.4vw,52px)] font-bold leading-[1.02] tracking-[-0.02em]";
const btnPrimary =
  "inline-flex min-h-[52px] items-center rounded-md bg-primary px-[26px] text-[17px] font-bold text-primary-foreground no-underline hover:text-primary-foreground hover:brightness-110";
const btnOutline =
  "inline-flex min-h-[52px] items-center rounded-md border-[1.5px] border-foreground px-[26px] text-[17px] font-semibold text-foreground no-underline hover:text-foreground hover:bg-card";

/* ---------------- Hero ---------------- */
export function Hero(props: {
  kicker: string;
  title: string;
  subline: string;
  body: string;
  photos: CollagePhoto[];
}) {
  return (
    <header className="relative isolate">
      <div aria-hidden="true" className="hero-atmosphere absolute inset-0 -z-20" />
      <div aria-hidden="true" className="grain absolute inset-0 -z-20" />
      <StaffLines d={STAFF_PATHS.hero} animate className="absolute inset-0 -z-10 h-full w-full" />
      <StaffNotes />

      <div className={`${container} grid items-center gap-10 pb-[120px] pt-10 sm:pb-[200px] [grid-template-columns:repeat(auto-fit,minmax(min(520px,100%),1fr))]`}>
        <div className="flex flex-col gap-6">
          <p className="m-0 font-mono text-sm uppercase tracking-[0.14em] text-sage-soft">{props.kicker}</p>
          <h1 className="m-0 font-display text-[clamp(60px,8.4vw,124px)] font-bold leading-[0.92] tracking-[-0.03em]">
            {props.title}
          </h1>
          <p className="m-0 font-display text-[clamp(24px,2.6vw,34px)] font-medium italic leading-tight text-coral-soft">
            {props.subline}
          </p>
          <p className="m-0 max-w-[520px] text-lg leading-relaxed text-muted-foreground text-pretty">{props.body}</p>
          <div className="mt-1 flex flex-wrap gap-3">
            <a href="#book" className={btnPrimary}>Book the band</a>
            <a href="#shows" className={btnOutline}>Upcoming shows</a>
          </div>
        </div>
        <PhotoCollage photos={props.photos} />
      </div>
    </header>
  );
}

/* ---------------- Orbit rings (from the "Chew On This" direction) ---------------- */
function OrbitRings({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 600 600" fill="none" stroke="var(--foreground)" strokeWidth="1.4" className={className}>
      <ellipse cx="300" cy="300" rx="140" ry="126" transform="rotate(10 300 300)" />
      <ellipse cx="300" cy="300" rx="190" ry="168" transform="rotate(-18 300 300)" />
      <ellipse cx="300" cy="300" rx="240" ry="214" transform="rotate(28 300 300)" />
      <ellipse cx="300" cy="300" rx="286" ry="252" transform="rotate(-8 300 300)" />
    </svg>
  );
}

/* ---------------- Shows ---------------- */
function formatGigDate(iso: string) {
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return { day: "[DAY]", date: "[Month DD]" };
  return {
    day: d.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase(),
    date: d.toLocaleDateString("en-US", { month: "long", day: "numeric" }),
  };
}

export function ShowsSection({ gigs }: { gigs: PublicGig[] }) {
  return (
    <section id="shows" className="relative isolate overflow-hidden border-y border-forest-line bg-forest-deep">
      <OrbitRings className="absolute -right-40 -top-44 -z-10 h-[560px] w-[560px] opacity-30" />
      <div className={`${container} flex flex-col gap-8 py-[88px]`}>
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className={h2}>Where we&apos;ll be</h2>
          <a href="/shows" className="inline-flex min-h-11 items-center font-semibold">Full calendar →</a>
        </div>
        <div className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr))]">
          {gigs.map((g) => {
            const { day, date } = formatGigDate(g.date);
            return (
              <article key={g.id} className="flex flex-col gap-3 rounded-[18px] bg-forest-card p-[26px]">
                <span className="font-mono text-[13px] tracking-[0.12em] text-coral-soft">
                  {day}{g.time ? ` · ${g.time}` : ""}
                </span>
                <span className="font-display text-[32px] font-medium italic leading-[1.1]">{date}</span>
                <span className="text-[19px] font-semibold">{g.isPrivate ? "Private party" : g.venue}</span>
                <span className="text-[15px] text-forest-muted">{g.isPrivate ? "Want one? Get in touch." : g.city}</span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Last night's trip ---------------- */
export function SetlistSection({ setlist }: { setlist: PublishedSetlist }) {
  return (
    <section id="setlists" className={`${container} grid items-start gap-14 py-24 [grid-template-columns:repeat(auto-fit,minmax(min(420px,100%),1fr))]`}>
      <div className="flex flex-col gap-[18px]">
        <h2 className={h2}>Last night&apos;s trip</h2>
        <p className="m-0 text-lg leading-relaxed text-muted-foreground">
          Every show&apos;s setlist goes up the night of, straight from the band&apos;s setlist app. An arrow means one song melted into the next.
        </p>
        <a href="/setlists" className="inline-flex min-h-11 items-center self-start font-semibold">Browse past setlists →</a>
      </div>
      <SetlistRoute setlist={setlist} />
    </section>
  );
}

/* ---------------- Band ---------------- */
export function BandSection({ members }: { members: BandMember[] }) {
  return (
    <section id="band" className="relative isolate pb-28 pt-6">
      <StaffLines
        d={STAFF_PATHS.band}
        viewBox="0 0 1440 400"
        lines={3}
        gap={20}
        outerOpacity={0.5}
        className="absolute left-0 top-[150px] -z-10 h-[400px] w-full"
      />
      <div className={`${container} flex flex-col gap-12`}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className={h2}>
            Five ruminators, <span className="italic text-sage-soft">five voices</span>
          </h2>
          <p className="m-0 max-w-[420px] text-[17px] leading-normal text-muted-foreground">
            Everybody sings. Nobody&apos;s in a hurry to get to the end of the song.
          </p>
        </div>
        <BandPrints members={members} />
      </div>
    </section>
  );
}

/* ---------------- Music + subscribe ---------------- */
export function MusicSignup({ youtubeId }: { youtubeId?: string }) {
  return (
    <section id="music" className={`${container} grid gap-8 pb-24 [grid-template-columns:repeat(auto-fit,minmax(min(420px,100%),1fr))]`}>
      <div className="relative aspect-video w-full overflow-hidden rounded-[22px] bg-[#26332b]">
        {youtubeId ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
            title="The Ruminators live"
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground">Live video (YouTube)</div>
        )}
      </div>
      {/* TODO: point at the email-list provider (server action or provider form endpoint) */}
      <form className="flex flex-col justify-center gap-3.5 rounded-[22px] border border-border bg-card p-[38px]">
        <h2 className="m-0 font-display text-[38px] font-bold leading-[1.05] tracking-[-0.02em]">
          Free downloads, <span className="italic text-coral-soft">first dibs on tickets</span>
        </h2>
        <p className="m-0 text-base leading-normal text-forest-muted">Live recordings from recent shows, delivered to your inbox.</p>
        <label htmlFor="signup-email" className="text-sm font-semibold">Email</label>
        <div className="flex flex-wrap gap-2.5">
          <input
            id="signup-email"
            name="email"
            type="email"
            required
            placeholder="you@example.com"
            className="min-h-[50px] flex-[1_1_220px] rounded-md border border-input bg-background px-3.5 text-base text-foreground placeholder:text-subtle-foreground"
          />
          <button type="submit" className="min-h-[50px] cursor-pointer rounded-md bg-primary px-[22px] text-base font-bold text-primary-foreground hover:brightness-110">
            Subscribe
          </button>
        </div>
      </form>
    </section>
  );
}

/* ---------------- Booking ---------------- */
export function BookingCta() {
  return (
    <section id="book" className="relative isolate overflow-hidden bg-forest">
      <StaffLines
        d={STAFF_PATHS.booking}
        viewBox="0 0 1440 360"
        lines={3}
        outerColor="var(--foreground)"
        centerColor="var(--coral-soft)"
        outerOpacity={1}
        className="absolute inset-0 -z-10 h-full w-full opacity-45"
      />
      <div className={`${container} flex flex-col items-center gap-[22px] py-[104px] text-center`}>
        <h2 className="m-0 font-display text-[clamp(42px,5.2vw,70px)] font-bold leading-[1.02] tracking-[-0.02em]">
          Got a backyard? <span className="italic text-coral-tint">We&apos;ve got a jam.</span>
        </h2>
        <p className="m-0 max-w-[620px] text-[19px] leading-normal text-[#dfe6dc]">
          House parties, block parties, charity fundraisers and private events across South Florida.
        </p>
        {/* TODO: booking form route or mailto: [BOOKING EMAIL] */}
        <a href="/booking" className={btnPrimary}>Send a booking request</a>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
export function SiteFooter({ social }: { social: { facebook: string; instagram: string; youtube: string } }) {
  return (
    <footer className={`${container} flex flex-wrap items-center justify-between gap-4 py-8 text-[15px] text-subtle-foreground`}>
      <span className="font-display text-[22px] font-bold italic text-foreground">the Ruminators</span>
      <div className="flex flex-wrap gap-5 font-semibold">
        <a href={social.facebook}>Facebook</a>
        <a href={social.instagram}>Instagram</a>
        <a href={social.youtube}>YouTube</a>
      </div>
      <span>© {new Date().getFullYear()} The Ruminators</span>
    </footer>
  );
}
