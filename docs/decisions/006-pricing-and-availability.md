# D006 — Pricing and availability

Accepted by the owner on 2026-12-22 · Catalog decision 3 of 7 · [Blueprint §9](../../BLUEPRINT.md)

## Pricing

Use shared, independently testable rules for cards, details and option selections. Each [variant](004-products-and-variants.md) owns its price and inventory. Use precision-safe amounts with explicit currency. The coding agent will choose the representation. Calculate summaries on demand without storing or caching product-level prices.

| Context | Customer sees |
| --- | --- |
| Available variants share a price | One price |
| Available prices differ | “From” the lowest price on cards and the range on details |
| Partial selection | Price or range for matching available variants |
| Complete selection | Selected variant’s exact price when known |
| Missing or invalid price on an available variant, or conflicting currencies | “Price unavailable” in place of the affected summary. A narrower selection with reliable pricing can still show a price. |

Exclude sold-out variants from advertised prices. A missing price implies neither zero nor sold out. For example, if a $19 size is sold out and the remaining sizes cost $24 and $29, show “From $24” on the card. If the $29 price is missing, suppress the summary. A customer who selects the $24 size still sees $24.

## Availability

- Use “In stock”, “Sold out” or “Check availability on eBay”. Keep listing lifecycle, availability and exact quantity distinct. An unknown quantity alone does not establish a stock status.
- For an active listing, one confirmed available variant establishes availability. Only mark a product sold out when all variants are confirmed unavailable. Incomplete evidence cannot establish a sellout.
- Show sold-out options with a clear indicator and disable purchasing them. Omit impossible combinations where practical. Never substitute a different selection automatically.
- On Shop and category pages, show fully sold-out products last, preserving order within each group. Leave “Hide sold-out products” unchecked by default. The filter applies only to fully sold-out products. Keep their detail pages accessible where permitted and disable purchasing.
- Exclude fully sold-out products from featured placements and new arrivals. Preserve merchant settings so restocking restores eligibility automatically. Ended listings are a separate case.

## Rationale and limits

The planning and coding review found that cards and details can share one price calculation. Different labels add little work. Keeping sold-out products discoverable gives customers control while placing available merchandise first. The conservative pricing rule sacrifices some numeric previews to avoid advertising an unverified minimum.

The MVP excludes promotional pricing, exact public quantities and low-stock messaging. Revisit caching only if measured performance warrants it. Decision 6 covers freshness and incomplete syncs. Decision 7 covers redirection when a price is missing. These rules are approved for planning and await implementation and [live API validation](../research/EBAY_ACCESS_VALIDATION.md).
