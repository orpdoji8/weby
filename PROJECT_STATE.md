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
3. **Planning agent** — Review that evidence before choosing an API or database design. Use the results to revisit [Decision 6](docs/decisions/009-catalog-updates.md).

## While access is pending

**WEBY-003 is in planning. No coding assignment has been issued.** The proposed offline catalog work would separate fixture retrieval from Home, Shop and product details.

All seven catalog discussions are complete. Decisions 1–5 and 7 are accepted. Decision 6 remains provisional. See the [decision log](docs/decisions/README.md).

Plan local image fixtures and selection tests for WEBY-003. Schedule interactive gallery work separately. Use WEBY-002 evidence to assess direct image delivery and revisit the need for an attribute dictionary.

**Decision 6 is provisional pending WEBY-002 testing.** The owner reports fewer than 100 active listings. Use two hours as the working target for one shared catalog update.

At 12 updates daily, one detail request per listing would mean fewer than 1,200 scheduled detail requests. Discovery, retries and manual updates add work.

**Decision 7 is accepted.** During WEBY-002, check whether [purchase links](docs/decisions/010-purchase-links.md) keep the exact selected options on eBay. Record any gaps without purchasing.

Resume with WEBY-002 access status. Review the evidence, then prepare the WEBY-003 assignment for owner handoff.

## Planning references

Use the [decision log](docs/decisions/README.md) for why we chose a direction, the [blueprint](BLUEPRINT.md) for approved scope, the [codebase map](CODEBASE_MAP.md) for implementation and the [development process](DEV_PROCESS.md) for handoffs. The planning agent refreshes this summary when assignments, blockers or owner decisions change. Check the linked plan for scope and acceptance and the latest report for execution evidence.
