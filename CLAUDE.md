# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

# The Ruminators — Public Site Conventions

The band's public website (theruminatorsband.com): Home, Events, Music, Contact. The roadmap and
decisions live in the tracking issue (#14). Gigs come from the setlists app's public feed
(rsalit1516/setlists#161); everything else is content files in `content/`.

## Workflow — Starting a Story

- Every GitHub issue ("story") is implemented in its own git worktree; never commit directly on
  `develop` or `main`. Create it with the `EnterWorktree` tool, or
  `git worktree add .claude/worktrees/<slug> -b issue-<n>-<slug> origin/develop`.
- Name the worktree/branch `issue-<number>-<short-slug>`.
- **Branch from `develop`, not `main`.** Run `git fetch origin` and base on `origin/develop`.
- Leave the worktree in place until the PR merges.

## Workflow — Finishing a Story

- Commit, push, and open a PR with `gh pr create --base develop`. Never merge it yourself; the
  owner merges in the GitHub UI.
- The PR body references the issue (`Closes #n`) and says how it was verified (tests, lint,
  typecheck, build).

## Workflow — Staged Releases (develop → main)

1. **Story PR → `develop`.** CI must pass. Merging deploys to **staging** (hidden from search
   engines, no login).
2. **Review on staging**, with the band when the change is visible.
3. **Release PR `develop` → `main`** only when the owner says it's ready:
   `gh pr create --base main --head develop`, listing the included stories. Production deploys
   after the owner approves it in GitHub Actions.

- Don't open a release PR on your own initiative.
- **Going live is a DNS change, not a deploy.** Until the launch story (#13) switches the domain,
  production only runs on its Azure hostname and the old GoDaddy site stays live.
- After any direct `main` change, merge `main` back into `develop`.

## Commands

```bash
npm run dev          # start dev server
npm run build        # production build
npm run lint         # ESLint
npm run typecheck    # tsc --noEmit
npm test             # run all tests (vitest, watch mode)
npx vitest run       # run all tests once
npx vitest run lib/utils.test.ts   # run a single test file
```

Use `npm ci` for clean installs. Resolving dependencies without the lockfile currently trips an
npm bug (`Cannot read properties of null (reading 'edgesOut')`); if you need to rebuild the
lockfile, run `npm install --legacy-peer-deps` first, then a plain `npm install`.

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16.5, App Router |
| Language | TypeScript (strict) |
| CSS | Tailwind CSS v4 |
| Component library | shadcn/ui (Base UI primitives, `@base-ui/react`) |
| Testing | Vitest + React Testing Library |
| Hosting | Azure Static Web Apps (staging + production) |
| Email | Resend (contact form), Cloudflare Turnstile for spam |

## File & Folder Structure

```
app/              # routes: /, /events, /music, /contact
components/       # UI, organized by area
  ui/             # shadcn/ui components; do not edit directly
content/          # editable site content (JSON); see docs/content.md
lib/              # loaders, feed client, helpers
public/           # static assets and photos
```

## Design Rules

- **Original artwork only.** Nothing derived from Grateful Dead imagery: no dancing bears,
  skeletons or skulls, Steal Your Face lightning-bolt skull, roses with skulls, or terrapins. Build
  on the band's own name instead (ruminate: thinking it over, long jams, the cud-chewing cow).
  This is about what we add: artwork already visible in the band's existing photos is fine.
- The logo is one shared component/asset so a professional logo can replace it in one place.
- **Mobile-first.** Default styles target phones; scale up with `sm:`, `md:`, `lg:`. Touch targets
  are at least 44×44px. Check layouts at 375px, 768px and 1280px.
- WCAG AA contrast, alt text on every meaningful image, keyboard-usable navigation.

## Server vs Client Components

- **Default to Server Components.** Pages and display components stay server-side.
- Add `'use client'` only for state, event handlers or browser APIs, and keep those components as
  leaf nodes.

## Data and Secrets

- **Gigs:** fetched server-side from `GIG_FEED_URL` with revalidation every few minutes. If the feed
  fails, serve the last good data; never break the page.
- **Content:** `await` the loaders in `lib/content/` (`getBand()`, `getMembers()`, `getPhotos()`, …);
  never import the JSON directly. Schemas are in `lib/content/schema.ts`. Server-only: don't import
  them from Client Components, or the validator ships to the browser.
- **Photos:** add with `npm run add-photo` (resizes, strips GPS metadata); see `docs/content.md`.
- **Photo credits must be visible.** The photographers' permission depends on attribution, so any
  page that shows a photo with a `credit` shows the credit too. This matters most for cropped photos
  (member portraits, collage), where the signature may be cut off.
- **Secrets and recipient addresses** (`CONTACT_RECIPIENTS`, `RESEND_API_KEY`, Turnstile keys) are
  Azure app settings, never committed. `.env.example` documents every variable; local values go in
  `.env.local`.
- This repo is **public**: never commit email addresses, keys or private band information.

## Mutations

- The only mutation is the contact form: a Server Action in `app/contact/actions.ts`, validated
  server-side, with Turnstile and a honeypot field. Show pending/error states with `useActionState`.

## Testing

- Vitest + `@testing-library/react` + `@testing-library/user-event`; tests are co-located
  (`feed.test.ts` next to `feed.ts`).
- Test loaders, the feed client (mapping, ordering, empty and error/fallback cases), Server Actions
  (with Resend mocked) and interactive Client Components.
- Don't test plain display Server Components that just map data to JSX.
- Every new or changed function in `lib/` or an `actions.ts` ships with tests in the same change.

## Code Style

- No comments unless the **why** is non-obvious.
- No `any`; use proper types or `unknown`.
- Named exports for components (shadcn components and Next.js route files are the exception).
- **No inline `style` props.** Use Tailwind classes; add a named class in `app/globals.css` when
  Tailwind can't express it.
