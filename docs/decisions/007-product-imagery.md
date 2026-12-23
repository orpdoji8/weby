# D007 — Product photography and galleries

MVP experience agreed on 2026-12-23 · Catalog decision 4 of 7 · [Blueprint §9](../../BLUEPRINT.md)

Use eBay listing photography so the merchant can maintain photos in one place. Leave local gallery imports, uploads, reordering and cover-image overrides for future consideration.

## What customers see

- Start with the listing gallery. Provide a primary image and thumbnails that work by touch and keyboard. Keep the product visible within a consistent frame.
- Associate image groups with confirmed [attribute values](005-product-attributes.md). Several variants can share the same group. For example, selecting a walnut finish shows walnut photos. Changing an unrelated size keeps the current photo in view.
- Show matching photos first, followed by images confirmed to apply across variants. If a photo fails, try another matching photo, then a suitable shared photo. Never present a different configuration as the selected one.
- When no suitable photo remains, show a neutral “Image unavailable” placeholder. Missing photography alone must not remove an otherwise eligible product from browsing or change its stock status.

## Boundaries

Leave the enlarged viewer, swipe gestures, zoom and advanced transitions for [visual refinement](003-visual-refinement.md). The initial gallery must still be responsive and accessible.

Keep image selection independent of delivery and presentation. The technical review will assess direct references, optimization and storage. Confirm real image associations during [WEBY-002](../research/EBAY_ACCESS_VALIDATION.md) before relying on them.
