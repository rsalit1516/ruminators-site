# The Ruminators: public site

The public website for The Ruminators, a South Florida classic rock and jam band. It is a rebuild of
[theruminatorsband.com](https://theruminatorsband.com), with the same pages (Home, Events, Music,
Contact) and a new design.

- Roadmap and decisions: the tracking issue, #14.
- Upcoming gigs come from the band's setlists app (public gig feed, rsalit1516/setlists#161).
- Everything else is content files in [`content/`](content/), edited through pull requests.

## Running locally

Requires Node.js 22.

```bash
npm ci
cp .env.example .env.local   # fill in what you need; the site runs without them
npm run dev                  # http://localhost:3000
```

Checks:

```bash
npm run lint
npm run typecheck
npx vitest run
npm run build
```

## How changes ship

1. Each change is a pull request into `develop`. CI runs lint, typecheck, tests and build.
2. Merging into `develop` deploys to **staging** for review. Staging is hidden from search engines.
3. When staging looks right, a release pull request from `develop` into `main` deploys to
   **production**, after approval in GitHub Actions.

Until launch (#13), production runs only on its Azure hostname. The live domain keeps showing the
old GoDaddy site until its DNS is switched over.
