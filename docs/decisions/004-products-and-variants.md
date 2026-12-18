# D004 — One product per eBay listing, one model for all variants

Accepted by the owner on 2026-12-17 · Catalog decision 1 of 7 · [Blueprint §9](../../BLUEPRINT.md)

For the MVP, import each eBay listing as one Weby product. All variants of that product lead back to the same listing. If the merchant lists three colors separately, Weby shows three products. If the merchant lists them together, Weby shows one product with color choices.

Each complete product has at least one variant. Variants carry price and inventory so the same rules can serve a handbag with no options and shoes sold in multiple sizes. Customers see only meaningful choices. A product with no options resolves its single variant automatically.

Keep Weby product and variant IDs independent of eBay identifiers. Import only confirmed combinations. A sold-out combination still exists, a missing combination cannot be inferred from option lists, and an incomplete response must never create a default variant. External field mappings still require [live validation](../../docs/research/EBAY_ACCESS_VALIDATION.md).

This keeps synchronization and purchase destinations straightforward. Similar products may appear separately. If that becomes a browsing problem, revisit grouping listings or linking a product to additional eBay destinations. Either would need rules for matching variants, choosing content and handling ended listings. Neither is part of the MVP.
