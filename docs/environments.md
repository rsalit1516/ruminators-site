# Environments and releasing

| | Staging | Production |
|---|---|---|
| Branch | `develop` | `main` |
| Azure Static Web App | `ruminators-site-staging` (rg `ruminators-site-staging-rg`) | `ruminators-site-prod` (rg `ruminators-site-prod-rg`) |
| Plan / region | Free, East US 2 | Free, East US 2 |
| URL | https://staging.theruminatorsband.com (also https://mango-grass-03f7fd60f.3.azurestaticapps.net) | https://kind-island-0fd1cab0f.6.azurestaticapps.net (later `theruminatorsband.com`, #13) |
| Deploys | Automatically on push to `develop` | On push to `main`, **after the owner approves** |
| Workflow | `.github/workflows/deploy-staging.yml` | `.github/workflows/deploy-production.yml` |
| Search engines | Blocked: `X-Robots-Tag: noindex, nofollow` on every response and a disallow-all `robots.txt` | Allowed |
| Login | None (deliberate: the content is public anyway) | None |

PRs into `develop` and `main` run `ci.yml` (typecheck, lint, tests, build; plus a non-required
dependency audit).

**There are no PR preview sites.** Both apps have staging environments disabled, so they can't use
up the Free plan's preview quota. Review happens on the staging site after merging to `develop`.

## Release flow

1. Branch from `develop` and open a PR into `develop`. CI must pass. Merge.
2. Staging redeploys. Review the change there, with the band if it's visible.
3. When it's ready, open a PR `develop` → `main`. CI must pass. Merge.
4. The production workflow waits for approval: GitHub → Actions → the run → *Review deployments*.
5. Approval builds and deploys production.

**Going live is a DNS change, not a deploy.** Until the launch story (#13) points
`theruminatorsband.com` at the production app, production only answers on its Azure hostname, and
the old GoDaddy site stays live. Deploying to production before launch is safe.
Records, nameservers and how to change them are in [dns.md](dns.md).

## Settings

| Setting | Where | Notes |
|---|---|---|
| `NOINDEX` | Staging deploy workflow (`env`) | **Build-time.** Next.js bakes the header and `robots.txt` in at build, so this can't be an Azure app setting. |
| `CONTACT_RECIPIENTS`, `RESEND_API_KEY`, `TURNSTILE_SECRET_KEY` | Azure app settings per app (#11) | Runtime, read by the contact Server Action. Staging sends to the owner only. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Deploy workflow `env` (#11) | Build-time (inlined into client code). |
| `GIG_FEED_URL` | Azure app settings per app (#9) | Staging: the setlists dev feed until rsalit1516/setlists#161 is in production. |

All settings are documented in `.env.example`.

## One-time setup (done for #3)

1. **Azure:** created both resource groups and Free Static Web Apps with the Azure CLI, *without*
   linking them to GitHub, so Azure didn't commit its own workflow files. Disabled staging (preview)
   environments on both apps:
   `az resource update -g <rg> -n <app> --resource-type Microsoft.Web/staticSites --set properties.stagingEnvironmentPolicy=Disabled`
2. **GitHub environments:**
   - `staging`: deployments allowed from `develop` only.
   - `production`: deployments allowed from `main` only, with the owner as required reviewer.
   - Each holds an `AZURE_STATIC_WEB_APPS_API_TOKEN` secret, the app's deployment token.
3. **Rotating a deployment token:** reset it in the Azure portal (Static Web App → Manage
   deployment token), then pipe the new one into the environment secret without printing it:
   `az staticwebapp secrets list -n <app> -g <rg> --query properties.apiKey -o tsv | gh secret set AZURE_STATIC_WEB_APPS_API_TOKEN --env <staging|production>`
4. **Branch protection** on `develop` and `main`: PR required; `Type-check, lint, test, build`
   required and up to date; no force pushes or deletions; admins can bypass.
