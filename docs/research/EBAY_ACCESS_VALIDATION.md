# WEBY-002 r1 — eBay access and representative-listing validation

Research/retrieval date: **2026-11-28, America/Los_Angeles**. Status: **production API validation blocked**. No production or sandbox API request, token request, or account change was made. Documentation GETs and public browser navigation are not API validation.

## 1. Confirmed context and access gap

Owner confirmed these three product links and [store](https://www.ebay.com/str/tjdiscounter), marketplace **eBay US**, and manual listing management in **eBay Seller Hub**. Purchases/inventory transactions remain on eBay; the owner's reference to a website “seller hub” does not introduce listing-management mutations into this research assignment.

Owner explicitly confirmed **no eBay Developers Program account**. Seller account access alone does not supply application credentials, enabled production access, OAuth scopes, or seller consent. Local inspection found no root `.env*` file and no `EBAY`-named environment variable; no unrelated credential stores or signed-in accounts were searched. No credential values were read or printed.

To unblock, the owner must handle developer registration/sign-in, production keyset creation/activation, applicable account-deletion compliance, and seller consent outside chat. This task does not perform those actions. See section 8 for a sequenced handoff. A successful authorized production read is still required by AC-3.

## 2. Representative evidence: public pages only

Browser observations below were made around **16:50–16:53 -08:00 on 2026-11-28**, signed out. Titles, item numbers, seller/store links, condition, prices, variation controls and availability labels were checked. Tracking parameters from owner URLs were removed. No purchase, cart, watchlist, message, listing edit or sign-in action occurred.

| Sample / canonical public link | Public observation | API result |
|---|---|---|
| [277900796264](https://www.ebay.com/itm/277900796264) | Men's kitchen/work shoes; Sonana → supplied store; USD 26.88, new with box; size and color controls. Size menu marked 11 and 12 out of stock. Page showed 4 available before choosing variations. | **Not run**: no developer account or authorized production token. Exact variation IDs, per-combination prices/stock and API field presence unverified. |
| [285040103721](https://www.ebay.com/itm/285040103721) | Women's moccasin boots; Sonana → supplied store; USD 19.88, new with box; color and size controls. Black color disabled/out of stock; Chestnut offered. Page showed 4 available before selection. | **Not run**, same blocker. Black being unavailable does not mean the entire listing ended. |
| [281960377594](https://www.ebay.com/itm/281960377594) | Women's DAISY flats; Sonana → supplied store; USD 19.99, new with box; size selector; 6 available shown before selection. | **Not run**, same blocker. Public UI quantity is not validated exact stock. |

All three public pages showed free shipping (standard for the first, USPS Ground Advantage for the others) and 30-day returns with buyer-paid return shipping. These are contextual observations, not guaranteed terms for every destination/variant. Seller display name is **Sonana**, public seller username exposed by the page's seller control is **sonanausa**, and store URL slug is **tjdiscounter**. Do not equate these identifiers or use the store slug as the API seller ID. Live API seller identity must match the owner-confirmed account before accepting data.

The first/third pages displayed revision timestamps Jun 29, 2026 and Dec 09, 2025 respectively; the second Dec 15, 2025. A page revision time is not a fresh inventory-check timestamp. Image galleries and seller descriptions were present; only minimal summaries are retained, no HTML or authenticated payloads.

Initial web retrieval of two links failed; following the supplied store link recovered the boots page, and browser navigation loaded the flats after an automatic browser-check redirect. No challenge was solved or bypassed. Some web-tool representations were labelled crawled three months earlier: the first listing's cached “6 available” differed from the live browser's “4 available.” Store-card prices also varied. **Use neither cached page counts nor unselected listing prices as authoritative API inventory/variant pricing.**

Coverage: active-looking purchasable pages and variations with unavailable options observed publicly. A whole ended/sold-out listing, a single-variant ordinary listing, differing currency/condition, and API results for every class remain **unverified**, not assumed not applicable. No extra seller listings were selected as API samples. No complete catalog count is established.

## 3. Current official API comparison

Everything in this section is **documented capability**, not merchant access or observed API output. Links were opened/read on the date above, including downloadable official contracts. References S1–S18 are listed in section 9.

| Option | Fit for this merchant / retrieval | Authorization and coverage limits | Recommendation |
|---|---|---|---|
| **Listing API (GraphQL)** | `sellerListingSearch` discovers authenticated seller listings; `sellerListings` reads one known listing per call. Active/ended/scheduled searches exist. [S1–S3] | User OAuth scope `https://api.ebay.com/oauth/api_scope/sell.listing.read` is accepted; broader `sell.listing` is unnecessary for proposed reads. Production keyset/scope entitlement and Seller Hub-created listing field coverage still need proof. | **First candidate to validate**, because it exposes a specific read scope and seller-owned listing queries. Selection remains proposed. |
| **Trading API** | `GetItem` known-ID detail; `GetMyeBaySelling` active-list discovery; `GetSellerList` dated seller listing retrieval. [S4–S6] | User OAuth supported; seller authorization needed for seller-only fields. Broader traditional authorization is not a guarantee of read-only privileges. Existing access/scopes must be checked before choosing it. | **Fallback** if Listing access/fields fail. Use only allowlisted retrieval calls; never ask for listing migration. |
| **Inventory API** | Inventory item + offer + item group reads for records managed in its model; SKU/offer/listing joins needed. [S7–S8] | User token; read scope `https://api.ebay.com/oauth/api_scope/sell.inventory.readonly` (broader write scope also accepted). No evidence manually created listings are represented. Migration creates objects/changes management and is excluded. | **Not the default** for these Seller Hub listings. Consider only if existing records are independently demonstrated; no migration to make validation work. |
| **Browse API** | Public item retrieval, legacy-ID bridge, variation/group detail, seller-filtered search. [S9–S11] | Application token via client credentials, base `https://api.ebay.com/oauth/api_scope`; no seller consent for public data. Buy production eligibility/additional license must be established, not inferred from seller ownership. Search is not an authoritative seller inventory feed. | Optional public detail cross-check if already approved; avoid making merchant catalog completeness depend on it. |

Read-only HTTP boundaries, **not executed**:

- Listing: `POST https://graphqlapi.ebay.com/graphql`, JSON **query only**, bearer User token and `X-EBAY-C-MARKETPLACE-ID: EBAY_US`. Variable inputs, not inline literal inputs; no mutations/introspection. Published guide provides production URL; Listing-specific sandbox endpoint/feature parity was not established. Do not guess a sandbox hostname. [S12]
- Trading: XML retrieval requests to `https://api.ebay.com/ws/api.dll`; sandbox `https://api.sandbox.ebay.com/ws/api.dll`, separate credentials/accounts. Appropriate call/site/version headers; OAuth User token in `X-EBAY-API-IAF-TOKEN`. HTTP POST does not make a GetItem request a listing mutation. [S13]
- Inventory: GET `https://api.ebay.com/sell/inventory/v1/inventory_item`, `/inventory_item/{sku}`, `/offer?sku=...`, `/inventory_item_group/{key}`. Sandbox REST uses `api.sandbox.ebay.com`, not live listings. [S8]
- Browse: GET `https://api.ebay.com/buy/browse/v1/item/get_item_by_legacy_id?legacy_item_id=...` and optional returned variation/group identifiers; separate sandbox REST host. Use marketplace header. Confirm US domestic shipping context without storing buyer address data. [S9–S11]

**Pagination/completeness:** Listing schema uses initial `maxPageSize`, then cursor/page controls; total counts may be null and per-result partial/error unions must be handled. Its cursor input comments mix page-number language with cursor output language: verify a second page before hardcoding continuation semantics. Trading GetSellerList requires a date window (maximum 120 days per window); detail-level pages are capped at 200; paginate all required windows and reconcile concurrent changes. GetMyeBaySelling lists paginate independently: request ActiveList only, avoiding order/sold lists. GetItem cannot establish full catalog coverage and loses older ended detail beyond its documented 90-day history. [S3–S6]

Inventory item pages use limit/offset/returned navigation (max 200 in current spec); inventory records can include unpublished offers and are not identical to listings. Browse search caps each result set at 10,000 with max 200/page; search filters, indexing, destination, and listing eligibility can omit items. Neither a missing search hit nor a finished page proves a listing ended. [S8–S10]

**Marketplaces:** US is present in the inspected Listing schema and Browse marketplace support matrix; Inventory overview documents API-enabled marketplaces. Trading uses numeric SiteID rather than a REST marketplace string (US 0). Nothing here proves actual account/category entitlement or identical cross-border results. Sandbox fixtures cannot satisfy production sample acceptance. [S3, S7, S11, S13]

## 4. Access lifecycle and operational constraints

Authorization-code flow yields a seller User token plus refresh token; client-credentials flow yields an Application token. The documented example User access lifetime is 7,200 seconds and refresh lifetime 47,304,000 seconds; use actual expiry metadata and allow early revocation. Reuse tokens, refresh only with already granted scope or a subset; an expired/revoked refresh token needs owner re-consent. Basic client credentials belong on the token endpoint, never as the GraphQL resource bearer token. The authorization guide has ambiguous generic Basic-header wording; the operation-specific GraphQL bearer requirements resolve this for the proposed query. Production/sandbox credentials and tokens are distinct. [S12, S14]

Published defaults (account quotas remain unobserved): Listing queries 5,000/day **per operation**, Trading 5,000/day, Inventory 2 million/day; Browse 5,000/day for methods other than getItems, with getItems separately limited. Confirm actual entitlement and short-period limits before production. GraphQL can signal rate limiting inside HTTP 200 (`RATE_LIMITED`), so HTTP success alone is insufficient. [S15–S16]

The API license content provisions require listing information no more than six hours behind eBay, other content within 24 hours, and age disclosure when less current. They also address deletion when content ceases to be public, visual separation of eBay content, and restrictions on publicly displaying seller-private content. This is a documented constraint, not owner-selected freshness. A longer business preference cannot override the applicable terms; confirm any specific agreement with eBay before release. No universal permission for indefinite raw-response/image caching was established. [S17]

Developer applications must subscribe to marketplace account-deletion notifications or obtain an applicable exemption before first production calls; exemption is for applications not storing eBay data. The planned saved catalog means exemption must not be presumed. Owner must establish the correct compliance status; no webhook, hosting or settings were configured here. [S18]

## 5. Field mapping: documentary candidates, no observed API fields

Every API cell below is **unverified against these listings**. Public prices/availability in section 2 do not fill that gap. Trading GetItem and Listing/Browse contracts are candidate sources, not a promise of response parity. [S2–S4, S9]

| Application-owned need | Candidate source / validation requirement | Proposed normalization |
|---|---|---|
| Listing identity | Listing `listingId`; Trading ItemID; Browse legacy ID vs REST item ID | Preserve each provider identifier as string plus confirmed seller/marketplace context. Never parse opaque REST IDs or use title/slug as identity. |
| Variant identity | Listing item IDs/traits; Trading Variations; Browse legacy variation/REST item ID | Listing ID + stable provider variant ID where supplied; if absent, retain traits and mark identity unresolved. SKU alone unsafe: optional, seller-defined, potentially reused across listings/marketplaces. |
| Seller and purchase URL | Authenticated seller context + public seller association; Trading seller/user and ViewItemURL; Browse seller/itemWebUrl | Compare seller to confirmed `sonanausa`; validate HTTPS eBay URL points at expected listing/variant. No affiliate/tracking parameters invented. Listing query purchase-URL coverage still needs proving. |
| Title, description, images | Listing sellerProduct; Trading Title/Description/PictureDetails; Browse detail | Treat seller HTML as untrusted; later sanitize before display. Missing image/description stays absent, not a fabricated claim. No review/customer content imported. |
| Price/currency/condition | Item-level fixed/auction price, currency and condition; variant-specific values | Decimal amount string + currency. Keep variant price separate from listing range; do not label a minimum or auction bid as a fixed purchase price. Missing currency invalidates price display. |
| Availability and stock | Lifecycle plus per-item availability; Trading selling status/quantity semantics; Browse estimated availability | `available / unavailable / ended / unknown` separate from `exactQuantity: number or null`. Missing != zero. Public “N available” or an estimate does not prove exact stock. Active listing may contain sold-out variants. |
| Shipping/returns | Listing fulfillment/return terms; Trading ShippingDetails/ReturnPolicy; Browse shippingOptions/returnTerms | Optional destination-context summaries and link to authoritative eBay terms; absent != free shipping/no returns. Never publish seller-private addresses/policy internals. |
| Times and provenance | Source start/end/revision fields where supplied; fetch time recorded locally | Separate source timestamps, per-field validation time, last successful detail read and failed-attempt time. A failed request never refreshes freshness. |

**Proposed contract sketch (documentation only, no schema/adapter implementation):**

`ImportedListing` owns `provider`, `sellerRef`, `marketplace`, `listingId`, `providerIds`, `purchaseUrl?`, `title`, `description?`, `images[]`, `condition?`, `listingStatus`, `variants[]`, `priceRange?`, `shippingSummary?`, `returnsSummary?`, `sourceTimes`, `observedAt`, `lastSuccessfulReadAt`, `coverageWarnings[]`. Each variant owns `providerVariantId?`, `sku?`, `traits[]`, `price? {amount,currency}`, `availability`, `exactQuantity?`, `quantityEvidence` and optional variant purchase URL. Required identity/title validation failure rejects the candidate update rather than inventing data.

`LocalMerchandising` separately owns internal catalog identity, slug, local category assignments, visibility, featured choices and editorial fields. Import updates cannot overwrite it. Relists with a new eBay listing ID are new source identities; an operator-approved association may preserve local presentation, never a blind SKU/title match. Private raw provider records must not become the UI contract.

## 6. Proposed failure and freshness behavior (not implemented/approved)

| Event | Proposed handling | Evidence level |
|---|---|---|
| Timeout, 5xx, malformed data, GraphQL errors/partial union | Preserve previous successful data and local merchandising; mark run partial/failed. Do not mark entire catalog unavailable. Retry transient reads with bounded backoff/jitter. | Design proposal; no simulated/live errors executed. |
| 401/expired access token | Refresh once only with existing authorized credentials; stop if unsuccessful. 403/missing scope is access failure, not ended inventory. | OAuth documentation + proposal; untested. |
| 429 or GraphQL RATE_LIMITED | Respect retry guidance/Retry-After if provided; stop bounded validation instead of quota-exhaustion tests. | Documented rate behavior + proposed policy. |
| Missing from search/page, null listing, wrong seller, 404 | Unknown/unverified; seek detail evidence. Never convert absence/partial enumeration into ended status. | Proposal; schema allows unavailable/null responses. |
| Explicit confirmed ended / variant sold-out | Disable normal purchase treatment for affected listing/variant; avoid disabling other variants. Remove public eBay content when no longer public under applicable terms; retain local merchandising independently subject to retention requirements. | Proposed display policy constrained by license; no ended API sample. |
| Freshness threshold exceeded | Keep last successful data internally as permitted, but stop showing stale imported listing content as current; show an appropriate non-product availability message/link only where permitted. An “updated” label alone does not excuse exceeding the display age limit. | Proposal; exact UI and retention policy need review. |

Manual-sync operating options for owner/planning review: (A) operator refreshes before opening the catalog and at intervals comfortably below six hours while it is visible, with automatic display expiry; (B) show imported catalog only during a bounded freshness window after a manual refresh, then withdraw stale content; (C) explicitly revise scope later to permit scheduled refresh if manual operation is inadequate. Recommend a **four-hour target and a conservative expiry before six hours** with latency margin, pending business review and applicable agreement. No scheduler or database is authorized by this proposal.

Catalog completeness is a separate run result (`complete / partial / unknown`) established only after all intended pages/windows/marketplaces succeed. For WEBY-002, completeness remains unknown; even a later three-item sample will prove only sample field coverage, not a full catalog snapshot.

## 7. Recommended bounded validation once access exists

Proposal: validate Listing first with `sell.listing.read`, one sellerListings query per owner ID and a single small sellerListingSearch page. Cap the exercise at **12 listing/discovery requests total**, one bounded retry per transient failure, and stop on authorization/rate failure; record partial coverage if the cap prevents continuation. A second discovery page is desirable only if present and within budget. No bulk extraction or mutations.

Before sending: confirm enabled production keyset and granted scope, account-deletion compliance, intended seller, EBAY_US header, endpoint, query-only body and minimal selections. Select only listing fields needed for mapping; exclude user notes, seller-private contact, customer/order data and additional scopes. Record method, environment, retrieval time, sanitized status/error code, listing ID, allowlisted fields and completeness caveats. Never save Authorization headers, tokens, auth codes, raw responses or detailed failure dumps.

Compare successful returned identities/URLs against section 2. Add one owner-supplied whole-ended/sold-out example if available; otherwise disclose missing class. Verify at least two variant choices where present and distinguish range prices, aggregate stock and exact variant quantity. A whole-ended example is still requested when the owner can supply one; do not change a listing to create it.

If Listing fails on permission/field coverage, record the exact sanitized result and evaluate Trading retrieval under already authorized access before recommending any additional consent. No executable probe is retained in this checkpoint: there are no credentials with which to test it, and documentation is sufficient for the current independent work.

## 8. Precise owner prerequisites and decisions

1. Owner signs up for eBay Developers Program using the official [getting-started guide](https://developer.ebay.com/develop/guides/sell/get-started-with-ebay-apis). Seller login is a separate account capability. Owner handles registration/agreements; this agent has created nothing.
2. Owner obtains a production application keyset and checks activation, scopes/Listing eligibility and account-deletion subscription or valid exemption. Do not choose “not persisting” merely to bypass activation. Future notification hosting work requires a separately scoped decision if needed.
3. Owner authorizes the correct seller through eBay's consent process for the available read scope. If it is absent, obtain eBay support clarification rather than requesting broad write permissions automatically. No new account/key/scope/settings action is performed under this assignment.
4. Configure existing credentials privately in approved local secret configuration, outside Git; report only variable names/location and non-secret access status. Possible names, **proposed and not configured**: `EBAY_CLIENT_ID`, `EBAY_CLIENT_SECRET`, `EBAY_USER_ACCESS_TOKEN`, `EBAY_REFRESH_TOKEN`. No `NEXT_PUBLIC_` secret variables. Never paste values, codes, screenshots containing keys, or tokens in chat.
5. Resume WEBY-002 r1: inspect updated Git/task state and configuration presence safely; run bounded authorized reads; append actual evidence/correction round. Until then AC-3 and observed-field AC-4 remain unmet/unverified.

Decisions pending: actual API eligibility/selection; seller-private versus public field boundaries; stable variant identity and URL behavior; precise stale/ended display/retention policy; business refresh cadence within documented limits; missing ordinary/non-variant and whole-ended sample classes. Smallest next execution is completing WEBY-002's read-only proof, not implementing persistence/sync yet.

## 9. Official source register

All sources below were opened/read **2026-11-28**. They establish documentation evidence only. Several old per-method links now redirect to API overview pages; official downloadable schema/specs were inspected for current operation details instead of relying on search snippets.

| Ref | Official source | Used for |
|---|---|---|
| S1 | [Listing Management](https://developer.ebay.com/develop/guides/sell/listing-management) | Seller retrieval alternatives, SKU caveats |
| S2 | [Modern APIs Migration Guide](https://developer.ebay.com/develop/guides/sell/modern-apis-migration-guide), [Listing overview](https://developer.ebay.com/develop/api/sell/listing) | Replacement mapping; no assumed field parity; write restrictions are not a read-coverage guarantee |
| S3 | [Listing GraphQL schema](https://developer.ebay.com/develop/api/spec/listing.graphqls) | Queries, read scope, pagination, lifecycle, variants, partial/null results |
| S4 | [Trading GetItem](https://developer.ebay.com/devzone/xml/docs/reference/ebay/GetItem.html) | Detail fields/history limit |
| S5 | [Trading GetSellerList](https://developer.ebay.com/devzone/xml/docs/reference/ebay/GetSellerList.html) | Date windows, pages, retrieval scope |
| S6 | [Trading GetMyeBaySelling](https://developer.ebay.com/devzone/xml/docs/reference/ebay/GetMyeBaySelling.html) | Active-list pagination; avoid sold/order containers |
| S7 | [Inventory overview](https://developer.ebay.com/api-docs/sell/inventory/overview.html) | Model, marketplace support, migration/management constraints |
| S8 | [Inventory OpenAPI](https://developer.ebay.com/develop/api/spec/inventory_api.json) | Read scopes, inventory/offer/group endpoints, pagination |
| S9 | [Browse overview](https://developer.ebay.com/develop/api/buy/browse_api), [Browse OpenAPI](https://developer.ebay.com/develop/api/spec/browse_api.json) | Application token, legacy/variant bridge, fields/search cap |
| S10 | [Browse filters](https://developer.ebay.com/api-docs/buy/static/ref-buy-browse-filters.html) | Seller filtering versus completeness |
| S11 | [Buy marketplace support](https://developer.ebay.com/api-docs/buy/static/ref-marketplace-supported.html), [Buy requirements](https://developer.ebay.com/api-docs/buy/static/buy-requirements.html), [Buying application guide](https://developer.ebay.com/develop/get-started/get-started-on-a-buying-application) | Marketplace support and production approval paths; approval not assumed |
| S12 | [Using eBay GraphQL APIs](https://developer.ebay.com/develop/guides/sell/using-ebay-graphql-apis) | Production transport, variables, bearer token, no introspection |
| S13 | [Using XML Trading API](https://www.developer.ebay.com/api-docs/user-guides/static/make-a-call/using-xml.html) | XML routing, environments and OAuth token header |
| S14 | [Authorization](https://developer.ebay.com/develop/guides/sell/authorization) | Consent, token types, expiry/refresh and environment separation |
| S15 | [Sell API call limits](https://developer.ebay.com/develop/api/sell/api_call_limits) | Default seller/operation quotas |
| S16 | [Buy API call limits](https://developer.ebay.com/develop/api/buy/api_call_limits) | Browse quotas and GraphQL rate-error semantics |
| S17 | [API License Agreement, section 8](https://developer.ebay.com/join/api-license-agreement) | Public display, deletion, age disclosure and six-hour listing freshness |
| S18 | [Marketplace account deletion](https://developer.ebay.com/develop/guides/buy/marketplace-user-account-deletion) | Production activation/subscription or exemption |

Documentation cautions: Buy onboarding describes Growth Check while the requirements page gives EPN/application/contracts steps—confirm the actual application path with eBay support for this business model. Authorization generic Basic wording must not override resource-specific bearer headers. Listing pagination descriptions need a live continuation check. New schema availability does not prove seller account entitlement. These uncertainties are preserved rather than silently resolved as merchant facts.
