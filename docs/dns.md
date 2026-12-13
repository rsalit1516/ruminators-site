# DNS for theruminatorsband.com

Azure DNS has answered for the domain since 2026-12-13, when the nameservers were switched from
GoDaddy. **Changes to the Azure zone are live.** The root and `www` still show the old GoDaddy site
until launch (#13).

| | |
|---|---|
| Registration | GoDaddy, in a band member's account. It stays there, with **auto-renew on**. |
| DNS zone | Azure DNS `theruminatorsband.com` (rg `ruminators-dns-rg`) |
| Nameservers | `ns1-03.azure-dns.com`, `ns2-03.azure-dns.net`, `ns3-03.azure-dns.org`, `ns4-03.azure-dns.info` |
| Delete lock | `protect-dns-zone`, on the zone's SOA record |

The zone has its own resource group because it serves staging, production and the setlists app, and
must outlive any one of them. A recreated zone can get different nameservers, which would take the
domain down until the GoDaddy account owner updated them.

The lock blocks deleting the zone but still allows every other record to be changed or removed.

## Records

| Name | Type | Value | TTL | Purpose |
|---|---|---|---|---|
| `@` | A | `76.223.105.230`, `13.248.243.5` | 3600 | GoDaddy Website Builder, the live site until #13 |
| `www` | CNAME | `theruminatorsband.com` | 3600 | Follows the root |
| `staging` | CNAME | `mango-grass-03f7fd60f.3.azurestaticapps.net` | 3600 | This site's staging app |
| `setlist` | CNAME | `proud-ocean-04af2510f.7.azurestaticapps.net` | 3600 | Setlists production app (rsalit1516/setlists#149) |

Azure manages the `@` NS and SOA records. Update this table whenever a record changes.

The root and `www` were copied from GoDaddy's zone export of 2026-12-13. One record was left out on
purpose: `_domainconnect`, which only serves GoDaddy's own setup tool. The domain had no MX or TXT
records, so no email depended on it.

GoDaddy managed the root record as "WebsiteBuilder Site" rather than as fixed addresses, so our copy
won't follow if GoDaddy changes those IPs. If the old site stops loading before launch,
check that first.

### Planned

| Name | Type | Value | When |
|---|---|---|---|
| Resend verification | TXT, MX or CNAME, as Resend specifies | From the Resend dashboard | #11 |
| `@` | A (alias) | `ruminators-site-prod` | Launch (#13) |
| `www` | CNAME | `kind-island-0fd1cab0f.6.azurestaticapps.net` | Launch (#13) |

## Nameservers

Only the GoDaddy account owner can change these. To check them and the live site:

```bash
nslookup -type=NS theruminatorsband.com 8.8.8.8     # the four azure-dns servers
nslookup theruminatorsband.com 8.8.8.8              # the two GoDaddy IPs, until launch
curl -I https://theruminatorsband.com
curl -I https://www.theruminatorsband.com
```

**To go back to GoDaddy DNS,** set the nameservers to `ns21.domaincontrol.com` and
`ns22.domaincontrol.com`. GoDaddy's zone doesn't have the subdomains added in Azure, so those would
stop working.

## Adding a subdomain

Create the CNAME first: Azure checks the public record, then issues the HTTPS certificate. This is how
staging was added:

```bash
az network dns record-set cname set-record -g ruminators-dns-rg -z theruminatorsband.com \
  -n staging -c mango-grass-03f7fd60f.3.azurestaticapps.net
az staticwebapp hostname set -n ruminators-site-staging -g ruminators-site-staging-rg \
  --hostname staging.theruminatorsband.com
```

## Before launch (#13)

- **Don't add the root domain with the portal's "Custom Domain on Azure DNS" option before launch
  day.** It creates the root records itself, which can point the live domain at the new site.
- `www` follows the root, so changing the root moves both. Each one still needs adding to the
  production app as a custom domain.
- Lower the TTL on `@` and `www` to 300 at least an hour beforehand, so the cutover and any rollback
  take effect quickly.
