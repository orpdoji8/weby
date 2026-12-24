# D010 — Purchase links

Accepted on 2026-12-24 · Catalog decision 7 of 7 · [Blueprint §3](../../BLUEPRINT.md)

## Customer choices

Require all needed options before purchase. Use the same selection that drives pricing and photos. Never silently substitute a different product or variant.

Open eBay in a clearly marked new tab only when the customer clicks. This keeps Weby available for further browsing.

## Button rules

| Situation | Action |
| --- | --- |
| Available selection with a confirmed price | Buy on eBay |
| Required options missing | Prompt for the remaining choices before purchase |
| Price or availability unknown on a current, valid public listing | Check on eBay |
| Invalid combination, confirmed unavailable, ended listing or invalid link | Disable purchase |
| Expired listing information | Withhold the listing under [D009](009-catalog-updates.md) |

Restrictions take priority over missing information. Validate both actions against approved HTTPS eBay destinations and the intended listing. Exclude sensitive data from links.

## Validation

During [WEBY-002](../research/EBAY_ACCESS_VALIDATION.md), check whether a variant link opens the right listing with every selected option intact. Stop before purchase.

Use variant links only when verified. Otherwise, open the matching listing and tell customers before leaving Weby to confirm their options on eBay.

Keep checkout and purchase confirmation on eBay. Defer click analytics, customer tracking and affiliate links.
