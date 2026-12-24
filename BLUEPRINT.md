# Weby — Project Blueprint

Status: Product direction approved through section-by-section review on 2026-11-26.

This document defines agreed product direction. It does not imply that planned features are implemented. CODEBASE_MAP.md describes actual implementation; TASK_PLAN.md records the active assignment and review; TASK_REPORT.md contains the coding agent's execution evidence. The approved workflow is recorded in DEV_PROCESS.md.

## 1. Project concept

Weby is a branded storefront that presents a merchant's products on its own website while using eBay as the purchase platform. Customers browse products, inspect details, learn about the business, and follow a clear “Buy on eBay” link to complete their purchase on eBay.

The website complements the merchant's eBay business. eBay integration is a client requirement and a central architectural dependency.

## 2. Core goal

- Present the merchant's brand professionally.
- Organize products into useful shopping categories.
- Display clear product photography, prices, descriptions, and condition.
- Build trust through accurate business, contact, shipping, and return information.
- Direct customers to the correct eBay listing to complete purchases.
- Allow later expansion without building speculative features now.

## 3. MVP purchase flow

Home → product/category browsing → product detail → Buy on eBay → purchase on eBay.

Require all necessary options before purchase. Clearly indicate that customer clicks open eBay in a new tab. Use only validated links to the correct listing.

Use a variant link only when tested. Otherwise, tell customers to confirm their choices on eBay. See [D010](docs/decisions/010-purchase-links.md) for button rules.

The first release does not process payments directly.

## 4. Target users

- Customers seeking a clear, branded way to browse the merchant's products.
- Customers comfortable completing their purchase on eBay.
- The merchant/admin organizing and selecting products for the storefront.

## 5. Design direction

Keep the original light retail direction: white or light backgrounds, clear navigation, large product photography, straightforward product cards, category-focused browsing, a strong homepage hero, possible promotional banners, trust/support links, and mobile-friendly layouts. Alpine Swiss remains a reference in spirit, without copying its design.

Clean means visually clear and organized, not necessarily plain or minimal. Distinctive motion, lighting, hover effects, and other eye-catching interactions are welcome when they preserve product visibility, readability, and intuitive navigation.

After functional implementation is complete and verified, hold a dedicated, substantial visual refinement phase. Revisit the Vercel Labs documentation and effects used during AWEC development; identify the exact reference before selecting techniques. Effects must support accessibility, reduced-motion preferences, device compatibility, and performance. Initial implementation must already be usable and responsive.

Provisional navigation: Home, Shop, New Arrivals, Categories, About, Contact.

Illustrative categories: Men, Women, Bags, Accessories, Shoes, Clearance. Final categories depend on the real catalog. Navigation and individual page sections can change during design.

## 6. Core pages

| Page | Proposed content and behavior |
|---|---|
| Home | Hero, featured categories, new arrivals, best sellers, brand introduction, promotional or seasonal banner |
| Shop | Product grid, category filter, images, titles, prices, short labels, links to product details and a “Hide sold-out products” option. Search and customer-selected sorting can follow later. |
| Category | Category title, description, and filtered product grid |
| Product detail | Images, title, price, condition, description, shipping/return note, Buy on eBay, related products |
| About | Merchant background, product focus, accurate reasons to trust the business, explanation of purchasing through eBay |
| Contact | Possible contact form, email, business note, FAQ link |
| Shipping and returns | Explain that applicable terms appear on the eBay listing and should be reviewed before purchase |

Keep these seven page types. Proposed sections and contact methods remain adjustable design choices. Best-seller labels, promotions, and trust statements require real merchant information; do not fabricate claims.

## 7. Admin area

First-release capabilities:

- Admin login.
- Product list.
- Show/hide products on the storefront.
- Assign local categories.
- Mark featured products.
- Manually sync products from eBay.
- See the last sync time, success/failure status, and actionable errors.

These controls manage storefront presentation. Hiding, categorizing, or featuring a product must not modify its eBay listing.

Future options include homepage banner management, local product titles and descriptions, category ordering, detailed sync logs and SEO editing.

## 8. eBay integration

Import relevant listing data: eBay item ID, title, price, currency, images, condition, availability, listing URL, and shipping information where available.

Serve the storefront from saved catalog data. Use one update process for scheduled and manual checks. Avoid overlapping runs.

The update interval remains provisional pending WEBY-002 testing. See [D009](docs/decisions/009-catalog-updates.md).

Integration rules:

1. Separate eBay-sourced listing fields from local merchandising fields. Syncs preserve local category assignments, visibility, and featured selections.
2. Failed or partial syncs must not accidentally erase the catalog or mark all products unavailable. Retain last successful data and record the failure.
3. Confirmed ended or sold-out listings must not appear normally purchasable. Define precise display behavior and acceptable data age before implementing synchronization.
4. Verify API access and suitability against the merchant's actual listings before selecting specific endpoints and finalizing the data model.

### Publishing imported products

Use eBay titles and descriptions for the MVP. Publish eligible new listings automatically after basic checks. Start with no featured status or local categories.

Keep hidden products hidden. A new eBay listing ID creates a separate Weby product. See [D008](docs/decisions/008-information-ownership.md) for ownership and publication rules.

## 9. Conceptual data model

These records describe required concepts, not a finalized database schema.

### Product

Each imported eBay listing maps to one Weby product. Each product links back to that listing alone. Keep their IDs separate.

Import title, description, images, condition, listing status and purchase URL. Weby manages the slug, categories, visibility and featured status.

Track creation, update and last successful sync times separately.

### Variant

Each complete product has one or more variants. A variant has its own Weby ID, any confirmed external identifiers, selected options, price, currency and inventory information. A product without selectable options has one implicit variant and shows no selector. Represent only confirmed configurations. A sold-out variant can still exist. See [D004](docs/decisions/004-products-and-variants.md) for the rationale and import boundaries.

### Product attributes and variation options

Keep core fields explicitly typed. Support any merchandise category through dynamic attributes with a key, display label and one or more text values. Each product determines which attributes describe it and which are selectable options. Each variant references its actual selections. Unfamiliar attributes must work with ordinary text and accessible controls even when specialized displays are removed.

Preserve source names, values and units subject to applicable data policies. Normalize only through explicit, verified mappings. The MVP needs no attribute dictionary. Reconsider one after validating real eBay responses against the documentation. See [D005](docs/decisions/005-product-attributes.md).

Pricing, availability, gallery selection and purchase redirection all use the same customer option selections.

### Pricing and availability

Calculate prices from available variants on demand. Cards show one price or “From” the lowest price. Details show the matching price or range as customers select options. Suppress unreliable numeric summaries when eligible prices are missing, invalid or in different currencies.

Show general availability. Disable sold-out variants and distinguish them from combinations that do not exist. Shop and category pages show fully sold-out products last by default and let customers hide them. Exclude these products from featured placements and new arrivals while preserving merchant preferences for restocking. See [D006](docs/decisions/006-pricing-and-availability.md) for the complete rules.

### Product photography

Use eBay listing photos for the MVP. Provide a basic accessible gallery with a primary image and selectable thumbnails. When a selected attribute value has a confirmed image group, prioritize those photos and include confirmed shared images. Keep otherwise eligible products discoverable with a neutral placeholder when no usable photo exists.

Use local fixtures offline. Prefer direct eBay image references in production once validated for public display, freshness and removal. Defer Weby-managed copies and optimization infrastructure. Keep selection and fallback rules independently testable. Stop after exhausting suitable images without changing commercial information.

Defer enlargement, swipe gestures, zoom and advanced transitions to visual refinement. A merchant-managed gallery remains a future possibility. See [D007](docs/decisions/007-product-imagery.md) for technical decisions and sequencing.

### Category

Name, slug, description, optional parent category, and display order.

Products can belong to zero, one or multiple local categories. Keep eBay categories separate. Defer automatic matching.

### SiteContent — FUTURE; OUTSIDE THE FIRST RELEASE

An optional future model for editable content sections, text, images, and active status. Initially maintain editorial copy, banners, and similar website content directly in the codebase, as with AWEC. Do not build a content-management system for the MVP. Product-management controls remain in scope.

### SyncLog

Sync type, status, message, and timestamps, with enough information to support first-release sync results and actionable errors. A detailed log-viewing interface remains future work.

### AdminUser

Admin identity and access information. Do not assume locally stored password hashes; choose the representation after selecting the authentication solution.

## 10. Technical direction

| Area | Decision/status |
|---|---|
| Framework | Retain Next.js and App Router from the legacy implementation |
| Language | Retain TypeScript |
| Styling | Retain Tailwind CSS |
| Database | PostgreSQL proposed |
| Database toolkit | Prisma proposed |
| Hosting | PROVISIONAL: Vercel is a temporary candidate; Firebase and other hosts remain open for evaluation |
| Authentication | Admin-only authentication using a maintained solution; provider and access method not yet selected |
| Integration | eBay APIs required; specific APIs depend on listing/access validation |

Confirm hosting against application runtime needs, operating requirements, and cost. Check package versions and compatibility when implementation begins.

## 11. First-release MVP

- Home, Shop, Category, Product Detail, About, Contact, and Shipping & Returns pages.
- Real product database.
- Admin login and product presentation controls described in Section 7.
- Scheduled and manual eBay updates with basic results and errors. Confirm timing through WEBY-002 evidence.
- Working purchase links to corresponding eBay listings.
- Mobile-friendly layouts.
- Basic SEO: page titles, metadata, and crawlable product pages.
- Production deployment.

Functional completion means both the customer browsing-to-eBay journey and the merchant product-management workflow work with real listing data. Follow functional completion and verification with the substantial visual refinement phase, then complete release verification.

## 12. Outside the first release

- Native checkout and shopping cart.
- Customer accounts and direct payment processing.
- Product reviews and loyalty program.
- Promotional pricing, including discounts, comparison prices and coupon calculations.
- Multi-seller marketplace.
- Automated order fulfillment.
- SiteContent editing system.

Unapproved future ideas do not expand the MVP.

## 13. Future possibilities — uncommitted and unprioritized

- Newsletter signup.
- Blog or buying guides.
- Advanced SEO controls.
- Product recommendations.
- AI-generated product descriptions.
- Multiple marketplace support.
- Broader merchant dashboard.
- Analytics dashboard.
- Google Merchant Center integration.
- Direct checkout.
- SiteContent editing, including banner/content management.
- Local product titles and descriptions, category ordering, and a detailed sync-log viewer.

These ideas have no assigned priority. Discuss their value and scope before approving implementation or supporting infrastructure.

## 14. Development philosophy and roles

Develop steadily through small, reviewable checkpoints without an artificial calendar deadline. Prefer understandable, modular code and verified outcomes.

- Project owner: sets priorities, resolves business questions, approves direction, and controls handoffs.
- Planning agent in this conversation: discusses decisions, composes initial documents, prepares bounded coding prompts, and reviews returned work against the assignment.
- Coding agent in a separate conversation: inspects the repository, implements the supplied task, verifies its work, updates implementation records, and reports evidence and blockers.

The owner can adjust prompts before sending them to the coding conversation and signals when work is ready for review. The planning agent reads the coding agent's TASK_REPORT.md directly. Routine implementation choices stay within the assigned scope; material product, service, or architectural changes return for discussion. The dedicated coding agent may use bounded codex-workers assignments and remains responsible for their review and the integrated result.

Use BLUEPRINT.md for intent, AGENTS.md for concise agent instructions, DEV_PROCESS.md for the handoff/review/release workflow, CODEBASE_MAP.md for actual implementation, TASK_PLAN.md for the active assignment and acceptance, and TASK_REPORT.md for execution results. Archive completed plan/report pairs under docs/tasks/WEBY-NNN/. Legacy workflow documents are references, not automatically adopted rules for the renewed project.

## 15. Updated development sequence

1. Finish planning together and compose the renewed documentation. Distinguish confirmed requirements, provisional choices, and future possibilities.
2. Give the coding agent a bounded legacy assessment: establish what works, what can be reused, and what needs attention.
3. Validate eBay integration early using representative merchant listings and required data, before committing to the full database and synchronization implementation.
4. Build the functional MVP in reviewable increments with clear outcomes, boundaries, acceptance criteria, and verification requirements.
5. After functional completion and verification, perform the substantial visual refinement phase.
6. Verify customer and merchant journeys, responsive behavior, accessibility, performance, and production readiness; deploy and verify the live release.

The legacy scaffold already exists. Do not repeat initial repository/scaffold work without a specific reason. Its local reference checkout is `weby legacy/`, cloned from `orpdoji8/weby` at commit `ab43c19743ffdb2886a19e17d6697853084415a6`. The clone was inspected but not installed or runtime-tested during planning.
