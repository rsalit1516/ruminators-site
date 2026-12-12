# The Ruminators — website redesign handoff ("Groove Collage — Night")

This folder is a design handoff for building the new **theruminatorsband.com** homepage in **Next.js**.
It is written so you can point Claude Code at it: *"Read `ruminators-site-handoff/README.md` and implement it."*

## What's in here

| Path | What it is |
|---|---|
| `README.md` | This brief: goals, structure, tokens, behavior, acceptance criteria |
| `reference/home-night.html` | **The approved design.** Standalone HTML; open in a browser. Source of truth for spacing, sizes and copy |
| `reference/home-day.html` | Light ("day") variant of the same layout, for a possible later light theme. Not in scope now |
| `reference/band-admin.html` | How the logged-in band area (setlist app features) should feel inside the site shell |
| `src/app/globals.css` | Design tokens as CSS variables + Tailwind v4 `@theme inline` mapping (same pattern as the Setlists app's shadcn tokens) |
| `src/app/layout.tsx` | Font loading via `next/font/google` (Fraunces, Public Sans, Geist Mono) |
| `src/app/page.tsx` | Homepage composed from the section components |
| `src/components/site/*` | Starter components; the bespoke ones (staff lines, collage, setlist chips, band prints) are done, the rest are straightforward |
| `src/lib/site-content.ts` | Copy, band members, placeholder gigs/setlist |
| `src/types/site.ts` | Types for gigs and published setlists (the contract with the Setlists app data) |

The `src/` files are **starters to merge into the existing repo**, not a drop-in replacement. Adapt paths, aliases (`@/`), and any existing layout/nav to what the repo already has.

## Goal

Replace the current GoDaddy-builder site with a Next.js site that:

1. Looks like `reference/home-night.html`: dark navy ground, white-bordered photo prints scattered in a loose collage, a curving five-line music staff threading through the page, Fraunces serif headlines.
2. Shares its visual language with the **Setlists** app (same navy/coral palette, Public Sans + Geist Mono, 10px radii), so the public site and the band admin area feel like one product.
3. Has a **Band login** entry point. Logged-in band members (admin role) get the Setlists features (Gigs, Setlists, Songs, Finance, Stats, Directory) inside the site shell — see `reference/band-admin.html`. **Phase 1 is the public homepage; the admin area is phase 2.**

## Assumed stack (check against the repo and adjust)

- Next.js App Router, TypeScript, React Server Components by default
- Tailwind CSS v4 (CSS-first config with `@theme inline`), shadcn/ui conventions for tokens
- `next/font/google` for fonts, `next/image` for photos
- Auth (phase 2): Microsoft Entra External ID with app roles, same as the Setlists app. Admin routes under `/band/*`, protected in middleware by role

## Page structure (top to bottom)

1. **SiteNav**: circle-and-wave logo mark + "the Ruminators" in Fraunces italic. Links: Shows, Setlists, Music, Band, Booking (in-page anchors on the homepage). **Band login** button (lock icon) → `/band` (or the sign-in flow). Wraps on mobile; a hamburger is fine below ~768px.
2. **Hero**: two columns (stack on mobile).
   - Left: mono kicker "For fans of the jam · South Florida", H1 "The Ruminators", italic coral subline "Songs worth chewing on, played the long way around.", short bio line, buttons **Book the band** (coral, primary) and **Upcoming shows** (outlined).
   - Right: **PhotoCollage**: 5 prints (white 10px border, drop shadow), each rotated between −7° and +5°, overlapping slightly, plus 3 translucent "tape" strips. Positions are percentages of a square box, so it scales down cleanly.
   - Behind it: **StaffLines** (5 parallel curves; middle line coral and thicker, others sage at ~55% opacity) sweeping along the bottom and rising behind the collage, with 4 note heads riding on it. Soft blue glow top right, coral glow bottom left, fine dot grain.
3. **Shows** ("Where we'll be"): full-bleed deep forest band, 3 gig cards (mono day/time in light coral, Fraunces italic date, venue, city), "Full calendar →". Faint orbit-ring ellipses top right.
4. **Last night's trip** (setlist): intro text left; right a dark card with Set I / Set II / Enc. rows. Songs are pill chips; **→** in coral between songs that segue; jams are a dashed sage chip. Data comes from the most recent published setlist (see Data).
5. **Band** ("Five ruminators, five voices"): 5 print-style figures (photo + name + mono instrument), each slightly rotated and vertically staggered, sitting along a 3-line staff curve.
6. **Music + Subscribe**: YouTube embed (16:9, rounded) beside a dark card with email signup ("Free downloads, first dibs on tickets").
7. **Booking**: forest band, centered "Got a backyard? *We've got a jam.*", copy about house parties, block parties, fundraisers, private events; coral **Send a booking request** button. 3-line staff curve behind at ~45% opacity.
8. **Footer**: wordmark, social links (Facebook, Instagram, YouTube), copyright.

## Design tokens

Defined in `src/app/globals.css`. Summary:

| Token | Hex | Use |
|---|---|---|
| `--background` | `#12161f` | Page ground (same as the Setlists app) |
| `--card` | `#1b1f29` | Cards, nav button, form panels |
| `--chip` | `#292e38` | Song chips |
| `--border` | `#2e333d` | Card borders, dividers |
| `--input` | `#383d48` | Input/outlined-button borders |
| `--foreground` | `#eeebe4` | Primary text |
| `--muted-foreground` | `#c9c6bf` | Body copy |
| `--subtle-foreground` | `#a3a9b4` | Captions, labels |
| `--primary` | `#c8635d` | Coral: primary buttons, staff center line, segue arrows |
| `--primary-foreground` | `#130807` | Text on coral |
| `--coral-soft` | `#f5a69f` | Coral text on dark (links, italic accents, mono labels) |
| `--sage` / `--sage-soft` | `#6fb07d` / `#88ca95` | Staff lines, jam chip, "five voices" |
| `--forest` | `#1f3d2b` | Booking band |
| `--forest-deep` / `--forest-card` | `#172a1f` / `#203a2b` | Shows band and its cards |
| `--slate` | `#5870a6` | Hero glow, avatar |
| `--print` | `#fffdf7` | Photo print borders |

**Type**
- Display: **Fraunces** 700 (italic 500/700 for accents). H1 `clamp(60px, 8.4vw, 124px)`, line-height .92, tracking −0.03em. H2 52px, tracking −0.02em.
- Body: **Public Sans** 400–700, 18px body / 1.6 line-height.
- Labels and data: **Geist Mono** 400–500, 12–14px, uppercase with 0.1–0.14em tracking.

**Shape**: 10px radius on buttons/inputs, 18–22px on cards; prints are square-cornered.

## Motion

- The staff's paths draw in on load (`stroke-dasharray` / `stroke-dashoffset`, ~5s ease-out). Class `.staff-draw` in `globals.css`.
- Respect `prefers-reduced-motion`: no draw animation, lines shown static.
- Nothing else animates. Optional: a subtle hover lift/straighten on prints (rotate toward 0°, translateY −4px). Keep it gentle.

## Responsive rules

- Content max width 1280px, 32px side padding (20px on phones).
- All multi-column sections use `grid-template-columns: repeat(auto-fit, minmax(min(<n>px, 100%), 1fr))` so they collapse to one column.
- The collage keeps its square aspect and percentage positions; it simply shrinks. On phones, place it **below** the hero text.
- Band prints wrap; drop the vertical stagger (`margin-top`) below 640px.
- Touch targets ≥ 44px. Test at 375px, 768px, 1280px, 1440px.

## Data (contract with the Setlists app)

See `src/types/site.ts`.

- **Upcoming shows**: the next 3 public gigs (date ≥ today, `isPublic`) from the Setlists DB (Azure SQL). Private parties should not show venue details.
- **Last night's trip**: the most recent gig whose setlist is **published**. Each set is an ordered list of entries; `segueToNext: true` renders a coral → after the chip; `isJam: true` renders the dashed sage chip.
- Fetch on the server (RSC) with revalidation (e.g. `revalidate = 300`) or tag-based revalidation triggered when a setlist is published in admin.
- Until wired up, use the placeholders in `src/lib/site-content.ts`.

## Assets needed from the band

- Hero collage: 5 photos (on stage, guitars close-up, crowd, keys, drums), any orientation; they're cropped by `object-fit: cover`.
- Band: 5 square-ish member photos.
- YouTube video URL; social profile URLs; booking email/contact form destination; email-list provider (Mailchimp, Buttondown, etc.).
- Put photos in `public/images/…` and reference them in `site-content.ts`. Until then the components render labeled placeholder tiles.

## Copyright and brand guardrails

All artwork here is original (CSS/SVG). **Do not** add Grateful Dead or other bands' iconography (dancing bears, Steal Your Face, roses-and-skull, lightning-bolt skulls, terrapins), and don't trace or copy other bands' posters or logos. The staff lines, note heads, orbit rings and circle-wave logo mark are ours to use.

## Accessibility

- Decorative SVG/tape/glow: `aria-hidden="true"`. Photos: meaningful `alt` text.
- Segue arrows: visually "→", announced as "segues into" (`aria-label` or visually hidden text).
- Text contrast ≥ 4.5:1 (the tokens above pass on `--background`); don't put coral `#c8635d` as small text on dark; use `--coral-soft`.
- Real `<button>`, `<a>`, `<label>` + `<input>`; visible focus rings (`--primary`).

## Acceptance criteria (phase 1)

- [ ] Homepage matches `reference/home-night.html` at 1440px and degrades cleanly at 375px
- [ ] Lighthouse accessibility ≥ 95; no layout shift from fonts (use `next/font`)
- [ ] Shows and setlist sections read from typed data (placeholder or live)
- [ ] Band login routes to `/band` (stub page is fine in phase 1)
- [ ] Reduced-motion respected
- [ ] No third-party band iconography

## Phase 2 (later): band area

Bring Setlists features under `/band/*` using the shell in `reference/band-admin.html`: same logo plus a green "BAND" pill; tabs Gigs, Setlists, Songs, Finance, Stats, Directory; "View public site" link; avatar menu. Reuse the Setlists app's existing pages and components. The tokens already match, so they should need little or no restyling. Publishing a setlist in admin should revalidate the homepage's "Last night's trip".
