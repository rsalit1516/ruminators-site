# DNS for theruminatorsband.com

**Status (2026-12-13):** the Azure zone is ready, but GoDaddy's nameservers still answer for the
domain. Changes in Azure have no public effect until the nameservers are switched (below).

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

Azure manages the `@` NS and SOA records. Update this table whenever a record changes.

These match GoDaddy's zone export of 2026-12-13, with one deliberate omission: `_domainconnect`, which
only serves GoDaddy's own setup tool. The domain has no MX or TXT records, so no email depends on it.

GoDaddy manages the root record as "WebsiteBuilder Site" rather than as fixed addresses. After the
switch, our copy won't follow if GoDaddy changes those IPs. If the old site stops loading before
launch, check that first.

### Planned

| Name | Type | Value | When |
|---|---|---|---|
| `staging` | CNAME | `mango-grass-03f7fd60f.3.azurestaticapps.net` | After the switch (#4) |
| `setlist` | CNAME | `proud-ocean-04af2510f.7.azurestaticapps.net` | After the switch (#4, rsalit1516/setlists#149) |
| Resend verification | TXT, MX or CNAME, as Resend specifies | From the Resend dashboard | #11 |
| `@` | A (alias) | `ruminators-site-prod` | Launch (#13) |
| `www` | CNAME | `kind-island-0fd1cab0f.6.azurestaticapps.net` | Launch (#13) |

## Switching the nameservers

The GoDaddy account owner does this:

1. Confirm auto-renew is on.
2. Replace the two GoDaddy nameservers with the four Azure ones above. Change nothing else: the
   registration and the Website Builder plan both stay.

Then check the result, allowing up to 48 hours for it to reach everyone:

```bash
nslookup -type=NS theruminatorsband.com 8.8.8.8     # the four azure-dns servers
nslookup theruminatorsband.com 8.8.8.8              # the two GoDaddy IPs
curl -I https://theruminatorsband.com               # the GoDaddy site still loads
curl -I https://www.theruminatorsband.com
```

**To undo it,** set the nameservers back to `ns21.domaincontrol.com` and `ns22.domaincontrol.com`.

## Adding a subdomain

Only works after the switch, because Azure checks the public record. For staging:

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
