# D007 — Product photography and galleries

Accepted on 2026-12-24 after technical review · MVP experience agreed on 2026-12-23 · Catalog decision 4 of 7 · [Blueprint §9](../../BLUEPRINT.md)

Use eBay listing photography so the merchant can maintain photos in one place. Leave local gallery imports, uploads, reordering and cover-image overrides for future consideration.

## What customers see

- Start with the listing gallery. Provide a primary image and thumbnails that work by touch and keyboard. Keep the product visible within a consistent frame.
- Associate image groups with confirmed [attribute values](005-product-attributes.md). Several variants can share the same group. For example, selecting a walnut finish shows walnut photos. Changing an unrelated size keeps the current photo in view.
- Show matching photos first, followed by images confirmed to apply across variants. If a photo fails, try another matching photo, then a suitable shared photo. Never present a different configuration as the selected one.
- When no suitable photo remains, show a neutral “Image unavailable” placeholder. Missing photography alone must not remove an otherwise eligible product from browsing or change its stock status.

## Boundaries

Leave the enlarged viewer, swipe gestures, zoom and advanced transitions for [visual refinement](003-visual-refinement.md). The initial gallery must still be responsive and accessible.

## Technical decisions and sequencing

- **4.17** Use local fixture images for offline development. WEBY-003 should cover ordered image references, shared groups, selection and fallback tests. Build the interactive gallery and test browser loading failures in a later functional task.
- **4.18** Prefer direct references to validated, publicly displayable eBay images for initial production delivery. Check actual image fields, associations and hosts during [WEBY-002](../research/EBAY_ACCESS_VALIDATION.md). Verify display rights, freshness and removal behavior before enabling production delivery.
- **4.19** Defer Weby-managed copies and image optimization infrastructure. Direct delivery may transfer larger files but avoids extra storage and cache removal work. Revisit if measurements show a performance problem and the delivery method can meet removal requirements.
- **4.20** Pricing, availability, gallery selection and purchase redirection must use the same customer option selections. The gallery can track its current photograph independently.
- **4.21** Keep image matching and fallback ordering independently testable, separate from delivery and rendering.
- **4.22** Try each suitable image at most once per failure sequence, then show the placeholder. Image failures must leave price, availability and purchase eligibility unchanged.
