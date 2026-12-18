# D005 — Product attributes and variation options

Accepted by the owner on 2026-12-17 · Catalog decision 2 of 7 · [Blueprint §9](../../BLUEPRINT.md)

New merchandise should ordinarily fit the catalog through data alone. Keep core product fields typed. Give each dynamic attribute a key, a display label and one or more text values. A key identifies an attribute within a product without requiring a shared vocabulary across the catalog.

The role of an attribute depends on the product. A lamp sold in brass alone can list finish as a specification. A lamp offered in brass and chrome can present finish as a choice. Each [variant](004-products-and-variants.md) records the actual selections that identify it. Use the same selection logic for any combination of option types.

Display unfamiliar specifications as text and provide accessible controls for unfamiliar options. Customers must still be able to choose a variant if a specialized control such as a swatch is removed.

## When to revisit normalization

Preserve source names, values and units where data policies allow. Accept some inconsistent labels initially. Guessing that two attributes mean the same thing could merge distinct options such as interior and exterior color.

Defer a shared dictionary. After [WEBY-002](../research/EBAY_ACCESS_VALIDATION.md) tests the documented fields against real listings, review whether recurring differences hinder browsing or filtering. If justified, map only verified equivalents and retain the original information. Advanced value types, unit conversions and category-specific interpretation remain future possibilities.
