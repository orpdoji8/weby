# Weby — Project state

Updated 2026-12-24 by the planning agent.

**WEBY-002 r1 is blocked on eBay developer access.** No other coding assignment is active. The storefront runs on four mock products with placeholder images and disabled purchase buttons. Live listings, synchronization and deployment remain unverified.

## Where to resume

| Work | Status | Evidence |
| --- | --- | --- |
| WEBY-001 r1 · Repository and mock storefront | Owner accepted the baseline on 2026-11-28 | [Acceptance and limitations](docs/tasks/WEBY-001/TASK_PLAN.md) · [Verification](docs/tasks/WEBY-001/TASK_REPORT.md) |
| WEBY-002 r1 · eBay access and listing validation | Blocked after research. The plan's “Ready” describes the original handoff. | [Assignment](TASK_PLAN.md) · [Latest execution report](TASK_REPORT.md) · [Access research and setup, §8](docs/research/EBAY_ACCESS_VALIDATION.md) |

The owner confirmed the US store, manual Seller Hub workflow and three sample listings. All three have variations. The owner subsequently reported two rejected developer registrations. No approval has been confirmed. Public listing checks are complete for those samples.

1. **Owner** — Resolve developer registration, confirm production activation and applicable compliance requirements, then authorize seller read access. Keep credentials outside chat and Git. Share only readiness and the configuration location.
2. **Coding agent, after owner handoff** — Resume WEBY-002 r1. Perform a bounded authorized production read for at least one confirmed listing (AC-3), verify field and variant mapping (AC-4), and append evidence and remaining gaps to the report.
3. **Planning agent** — Review that evidence before recommending an API or committing to a database and sync design. Resolve how manual sync can keep displayed prices and availability current, including what visitors see when data expires. The proposed four-hour refresh target remains open.

## While access is pending

**WEBY-003 is in planning. No coding assignment has been issued.** The proposed offline catalog work would separate fixture retrieval from Home, Shop and product details.

The owner accepted 4 of 7 catalog decisions covering [products and variants](docs/decisions/004-products-and-variants.md), [dynamic attributes](docs/decisions/005-product-attributes.md), [pricing and availability](docs/decisions/006-pricing-and-availability.md) and [product imagery](docs/decisions/007-product-imagery.md).

Plan local image fixtures and selection tests for WEBY-003. Schedule interactive gallery work separately. Use WEBY-002 evidence to assess direct image delivery and revisit the need for an attribute dictionary.

**Next discussion — Decision 5, external and local information ownership.** Sync freshness and purchase redirection follow.

## Planning references

Use the [decision log](docs/decisions/README.md) for why we chose a direction, the [blueprint](BLUEPRINT.md) for approved scope, the [codebase map](CODEBASE_MAP.md) for implementation and the [development process](DEV_PROCESS.md) for handoffs. The planning agent refreshes this summary when assignments, blockers or owner decisions change. Check the linked plan for scope and acceptance and the latest report for execution evidence.
