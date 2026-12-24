# D008 — Who controls product information

Accepted on 2026-12-24 · Catalog decision 5 of 7 · [Blueprint §§7–9](../../BLUEPRINT.md)

## Ownership

eBay supplies listing details, prices, stock, variants, photos, shipping, returns and purchase links. Use its titles and descriptions without local edits or automatic rewriting.

Weby manages internal IDs, page addresses, visibility, local categories and featured choices. Updates preserve these choices. Weby never changes eBay listings.

Weby tracks import results, missing information, update times and errors separately. Keep the last successful check distinct from the latest attempt.

## Publication

Automatically publish new listings that pass basic checks. This avoids a second approval step. Withhold invalid, restricted or ended listings.

Start new products unfeatured and uncategorized. Show them in Shop. Missing photos get placeholders. Follow [D006](006-pricing-and-availability.md) for sold-out products and missing prices.

Keep merchant preferences separate from eligibility. Restoring eligibility never makes a merchant-hidden product visible.

## Categories and relisting

Allow any number of local categories, including none. A single bag can appear in both Travel and Accessories. Defer automatic matching with eBay categories.

Treat each new listing ID as a new product. Never transfer settings based on similar names, photos or SKUs. This avoids linking unrelated items.

Revisit merchant-approved transfers if relisting creates repeated work. Consider local title and description editing later if the merchant needs it.
