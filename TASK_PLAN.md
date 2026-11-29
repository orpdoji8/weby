# WEBY-002 — Validate eBay access and representative listing data

Assignment revision: r1
Created: 2026-11-28 (America/Los_Angeles)
Status: Ready
Working folder: `C:\Users\wy829\OneDrive\Desktop\WebsiteY`
Repository / branch: `https://github.com/orpdoji8/weby.git` / `main`
Expected starting revision: the pushed planning checkpoint containing this assignment; inspect HEAD and origin/main before execution.

## Goal

Identify a supported way to read the merchant's existing eBay listings and prove which data the storefront can obtain before designing persistence and synchronization. Deliver evidence and a recommendation, not production integration code.

## Relevant context

- WEBY-001 r1 was accepted on 2026-11-28. Its plan/report are archived under `docs/tasks/WEBY-001/`.
- eBay is required; purchases remain on eBay. Storefront controls must not modify seller listings. Future sync must preserve local categories, visibility, and featured choices.
- Seller/store URL, marketplace, representative listing IDs, listing creation method, and authorized developer/API access have not yet been supplied. Do not infer these from fixtures or unrelated signed-in accounts.
- Validate listings as they are; do not migrate or alter them to accommodate an API.

## Included work

### 1. Prerequisites and research

Read the root instructions and accepted baseline. Create TASK_REPORT.md for WEBY-002 r1. Ask the owner early for non-secret inputs: seller/store URL, marketplace, 3–5 representative listing URLs/IDs, whether variants exist, how listings are managed, and whether developer/application access already exists. Continue official-documentation research while waiting.

Compare relevant current eBay seller-discovery/detail and public retrieval options, including Listing, Trading, Inventory, and Browse APIs where applicable. Evaluate existing-listing coverage, variants, marketplace support, pagination, sandbox versus production, and actual account eligibility. Do not assume Inventory exposes listings created through other tools or public search enumerates the complete seller catalog.

For viable approaches, identify token type, scopes, seller consent, expiry/refresh, rate limits, pagination, and relevant caching/display/deletion-notification requirements. Distinguish official documented requirements from observed account access. Flag contradictions in official sources. Recommend the smallest viable read-only approach, with reasons for alternatives rejected; API selection remains a proposal for review.

### 2. Bounded live validation

Use only owner-confirmed listings and available authorized access for a small set of read-only requests. Public pages can corroborate fields but do not prove API access. Do not substitute scraping for API validation.

Use existing approved credential configuration without printing values. If access is missing, explain exact owner setup/consent steps. Never request passwords, secrets, tokens, or authorization codes in chat or tracked files. Owner handles sign-in, key creation, and consent. This assignment does not authorize creating accounts/keys, granting new scopes, purchasing services, or changing account settings.

Inspect an ordinary active listing, a variant listing when present, and an ended/sold-out/unavailable example when available. Include differing condition, currency, or shipping cases only when relevant. Mark absent sample classes not applicable or unverified with reasons; do not invent listings or change seller state to create tests.

Map stable listing/variant IDs, seller identity, canonical purchase URL, title, description, images, price/currency, condition, availability, shipping/returns where supplied, and useful timestamps. Distinguish exact stock from availability, absent from zero values, and listing price ranges from variant prices. Check whether SKU alone is a safe identity.

Record method/endpoint, environment, retrieval date, result, and sanitized evidence for each sample. Commit only minimal sanitized field examples/summaries, never raw authenticated responses, headers, tokens, seller-private fields, or customer/order information.

Assess pagination and enumeration completeness, ended/missing listing detection, partial failure, retries, rate limits, and expired tokens. Use documentation or controlled local fixtures for unsafe/unavailable error scenarios; do not exhaust quotas or modify account state.

### 3. Decision handoff

Create `docs/research/EBAY_ACCESS_VALIDATION.md` with dated official sources, API/access comparison, sample evidence, field mapping, limitations, and recommendation. Include a proposed application-owned listing contract and its separation from local merchandising, without implementing a database schema or runtime adapter.

Present proposed freshness/ended-listing behavior and manual-sync operating options. Acceptable data age remains an owner business decision; do not portray a recommendation as approved. Record unresolved decisions and the smallest next implementation task in TASK_REPORT.md.

## Allowed artifacts and excluded work

Allowed: research documentation, minimal sanitized examples, and, if useful, an isolated read-only probe under `scripts/ebay-validation/` using existing runtime capabilities. Document its commands and removal; do not import it into application code. Bound requests and avoid sensitive logging. Token acquisition/refresh using existing expressly configured credentials is allowed as necessary for reads. GraphQL POST requests must contain queries only; no listing mutations.

Prefer no new dependencies. Propose any required new dependency/service before adding it.

Excluded: production adapter, persistence/Prisma, sync jobs, admin/auth UI, storefront changes, listing creation/revision/migration/ending, purchases, inventory/price changes, customer/order access, bulk extraction, deployment, hosting selection, account configuration, and changes inside `weby legacy/`.

## Acceptance criteria

- **AC-1:** Owner-confirmed seller/marketplace identity and actual access status are recorded without secrets. Missing prerequisites are explicit.
- **AC-2:** Current official sources support the API recommendation, token/scopes, access restrictions, coverage, pagination, and operational constraints.
- **AC-3:** At least one successful production API read of an owner-confirmed merchant listing has sanitized evidence. Applicable representative sample cases are checked; missing/inaccessible cases are explicit. Sandbox results, HTML, and documentation alone do not satisfy live validation.
- **AC-4:** Observed fields map to storefront needs, including variant identity, prices/currencies, purchase URL, availability, and absent-field handling. Exact stock and catalog completeness are not claimed without evidence.
- **AC-5:** Failure/freshness proposal distinguishes partial retrieval from ended listings, covers rate/token handling, and preserves local merchandising. Untested cases and owner decisions are labelled.
- **AC-6:** No seller or production application state changed. Research/report artifacts are sanitized and distinguish observations from proposals. Any retained probe is isolated and documented.
- **AC-7:** Task checkpoints and report follow-up are committed/pushed; Git references and remaining changes are identified.

If access or samples prevent AC-1/AC-3, finish independent research and publish a useful checkpoint, but report Blocked or In progress. Do not silently lower criteria or call research-only work completed validation. Owner can explicitly revise scope later.

## Required verification

- Open/read current official documentation and record URLs/retrieval dates; do not rely only on search excerpts.
- Inspect requests for read-only behavior, correct environment, bounded size, and credential handling.
- Verify samples belong to the owner-confirmed seller and purchase links identify the intended listings without purchasing.
- Review artifacts and staged changes for secrets, private data, and unintended application changes.
- Validate retained probe syntax and relevant normal/error handling; disclose unrun cases. Documentation-only work needs no application rebuild. Run appropriate checks if executable/configuration files change.
- Confirm push outcome. Never report live calls that were not run.

## Documentation updates

Create `docs/research/EBAY_ACCESS_VALIDATION.md` and TASK_REPORT.md. Update CODEBASE_MAP.md if retained scripts add actual structure. Add operational commands only after verification. Preserve BLUEPRINT.md, DEV_PROCESS.md, and assignment criteria; return decisions for planning review.

## Operational boundaries

Workers: optional bounded research/review if available; no credentials or private responses. Continue directly if worker tools are unavailable.
Git: commit/push coherent checkpoints to origin/main under standing authorization; no force-push/history rewrite.
Deployment: not authorized.
Owner inputs: request non-secret seller/listing/access details early while progressing independent research.

## Official research entry points

These are starting references, not preselected APIs or proof of account access. Verify current details during execution.

- https://developer.ebay.com/develop/guides/sell/listing-management
- https://developer.ebay.com/develop/guides/sell/modern-apis-migration-guide
- https://developer.ebay.com/develop/api/sell/listing
- https://developer.ebay.com/api-docs/sell/inventory/overview.html
- https://developer.ebay.com/develop/get-started/get-started-on-a-buying-application
- https://developer.ebay.com/api-docs/buy/static/buy-requirements.html

## Assignment revision history

2026-11-28 — r1: Initial read-only access and representative-listing validation assignment following WEBY-001 acceptance.

## Review rounds

Pending execution.

## Owner acceptance

Pending.
