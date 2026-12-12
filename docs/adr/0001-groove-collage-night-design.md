# 1. Site design: "Groove Collage — Night"

- **Status:** Accepted
- **Date:** 2026-12-12
- **Issue:** #5

## Context

Issue #5 called for 2–3 contrasting homepage concepts, each at its own staging route, for the band
to choose between. Three were built (`/concepts/a`–`c`: warm vintage, night stage, clean modern).
In parallel, a design handoff was produced in Claude Design: "Groove Collage — Night", with
reference HTML, design tokens and starter components. It is kept in
[`docs/design-handoff/`](../design-handoff/README.md).

## Decision

The site uses the **Groove Collage — Night** look:

- Dark navy ground (`#12161f`) with coral (`#c8635d`), sage and forest accents. These are the
  same colors and radii as the setlists app, so the two feel like one product.
- Fraunces for display type, Public Sans for body text, Geist Mono for labels and data.
- White-bordered photo prints in a loose collage, a curving five-line music staff with note heads,
  and orbit-ring ellipses. All of it is original CSS/SVG.
- Circle-and-wave logo mark with an italic "the Ruminators" wordmark, as one shared component so a
  professional logo can replace it in one place.

Concepts A–C are removed. They remain in this branch's history (commit "Design concepts A, B and
C") if the band wants to revisit one.

The band reviews the design on **staging** as it is built (#6, #8) instead of picking from
concepts up front. Their feedback becomes changes to the design system.

### We adopt the look, not the handoff's scope

The handoff describes a broader site than the v1 plan in #14. The v1 plan stands:

| Handoff | v1 (this project) |
|---|---|
| One long homepage with in-page anchors (Shows, Setlists, Music, Band, Booking) | Separate pages: **Home, Events, Music, Contact** |
| Reads gigs and setlists from the setlists database directly | Reads gigs from the setlists app's **public gig feed** (`GIG_FEED_URL`, rsalit1516/setlists#161). No database access |
| Private gigs shown as "Private party" | Hidden gigs are left out of the feed entirely (`showOnPublicSite = false`) |
| "Last night's trip": latest published setlist with segues and jams | **Postponed.** Needs setlists-side work first (a publish flag, segue and jam fields, and a feed for them). Already on #14's "Later" list |
| Email signup ("Free downloads, first dibs on tickets") | **Not in v1.** #14 decided on no mailing list |
| "Band login" → `/band`, with the setlists features moved into this site (phase 2) | **Not in v1.** An admin link into the setlists app is a later, separate story |
| "Send a booking request" → `/booking` | Booking goes through the Contact page (#11) |
| Copy and placeholders in `lib/site-content.ts` | Content lives in `content/`, read by typed loaders (#7) |

The home sections that fit v1 (hero with collage and staff, upcoming shows, band prints, booking
call-to-action, footer) are built in #8 from the design system in #6.

### Adapting the starters

The starter components in `docs/design-handoff/src/` are reference material. They are excluded
from typecheck and lint, and #6 adapts them into app code. The main changes:

- Replace inline `style` props and hard-coded hex values with Tailwind classes, theme tokens and
  named classes in `app/globals.css` (project rule: no inline styles).
- Merge the tokens into the existing shadcn `globals.css`, replacing the default neutral palette.
- `reference/band-admin.html` uses Bricolage Grotesque for headings. The public site uses Fraunces
  throughout; that page is out of scope until the band-area story.

## Consequences

- #6 builds tokens, fonts, logo, staff lines, collage, prints, header and footer, gig card.
- #8 builds Home from those parts; #9 reuses the gig card for Events.
- The real band photos from the concept work moved to `public/images/` for the collage and band
  prints. Which guitarist is in `guitar-1.webp` and `guitar-2.webp` still needs confirming.
- A future day (light) theme is possible from `reference/home-day.html`, but is not planned.
