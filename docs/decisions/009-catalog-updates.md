# D009 — Keeping listings current

Recorded 2026-12-24 · Catalog decision 6 of 7 · Provisional pending [WEBY-002](../research/EBAY_ACCESS_VALIDATION.md)

## Agreed direction

Use one process for scheduled updates and the merchant’s manual button. Check all imported listing details together to reduce duplicate requests and conflicting information.

Keep local choices intact. Track each listing’s last successful check separately from failed attempts. Show customers when Weby last checked the listing.

Stop showing expired listing information even if scheduled updates fail. During widespread outages, offer a link to the merchant’s eBay store.

## Before closing this decision

The [working interval](../../PROJECT_STATE.md) is adjustable. Check what one authorized read returns and whether it covers all variants. Estimate request volume against available limits.

Allow room for discovery, retries and manual updates. Verify timing and disclosure requirements. Record any gaps that the limited WEBY-002 tests cannot resolve.

No live schedule, full catalog scan or additional API access is authorized by this record.
