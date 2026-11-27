# Weby — Actual codebase map

Verified 2026-11-27 for WEBY-001 r1. This describes implementation, not the future MVP in BLUEPRINT.md.

## Runtime and routes

Next.js 16.2.9 App Router, React/React DOM 19.2.4, TypeScript 5.9.3, Tailwind 4.3.0, ESLint 9.39.4, from the preserved pnpm lockfile. Runtime/package-manager commands are in AGENTS.md and README.md.

`src/app/layout.tsx` composes Header, route content in `<main>`, and Footer; it defines shared title/description metadata. All application components are server components; no `use client` boundary, API route, middleware/proxy, server action, persistence, or provider integration exists.

| Route / file under `src/app/` | Actual behavior |
|---|---|
| `/` — `page.tsx` | Static hero/links; filters fixtures by `isFeatured` and displays three cards |
| `/shop` — `shop/page.tsx` | All four fixtures; no filtering/search/sorting |
| `/products/[slug]` — `products/[slug]/page.tsx` | Awaits params, finds fixture by slug, calls `notFound()` when absent; `generateStaticParams` prerenders four slugs; text image placeholder and disabled purchase button |
| `/about` — `about/page.tsx` | Static intended-flow copy; described purchase links are not implemented |
| `/contact` — `contact/page.tsx` | Static copy and `support@example.com`; no form/submission |
| `/shipping-returns` — `shipping-returns/page.tsx` | Reminder to review terms on eBay; no listing connection |
| Framework not-found | Unknown product slug returns HTTP 404 and default not-found content in shared layout |

## Modules and data flow

| Boundary | Responsibility / public inputs | Dependencies and replacement considerations |
|---|---|---|
| `src/types/product.ts` | `Product`: id, title, slug, price, currency, category, condition, shortDescription, isFeatured | Shared by fixtures and presentation. No images, purchase URL, availability, local visibility, sync timestamps, or provider types. Inspect all consumers when changing it. |
| `src/data/mock-products.ts` | Typed `mockProducts` export: four USD fixtures | Home, Shop, and detail import it directly. Replacing fixtures affects these three entry points; no data-access boundary yet. No import-time I/O. |
| `src/components/product/ProductGrid.tsx` | `ProductGrid({ products: Product[] })`; 1/2/3-column responsive grid | ProductCard and Product type; no business rules or external calls. |
| `src/components/product/ProductCard.tsx` | `ProductCard({ product: Product })`; placeholder, fields, formatted price, detail link | Product type, formatPrice, Next Link. Removing article hover transforms/shadows preserves content/link; reduced-motion handling is absent. |
| `src/lib/utils.ts` | `formatPrice(price, currency): string` via Intl.NumberFormat | Cards and details; only price formatting, no hidden state. |
| `src/components/layout/Header.tsx` | Brand/Home/Shop/About/Contact links | Next Link; stacked mobile header, horizontal from `sm`; no menu state/auth. |
| `src/components/layout/Footer.tsx` | Copyright and Shipping & Returns / Contact links | Next Link; static content. |
| `src/app/globals.css` | Tailwind, colors and fonts | Light baseline regardless of OS theme keeps dark text legible. Legacy source excluded. Geist variable aliases lack a font loader; body uses Arial/Helvetica. |

Flow: fixtures → Home featured filter / Shop array → ProductGrid → ProductCard → `/products/{slug}` → fixture lookup → formatted details. Details share the fixture export, not card internals. No live customer-to-eBay purchase path exists.

## Configuration and assets

- `package.json`, `.node-version`: versions/scripts; `typecheck` generates route types before explicit TypeScript checks.
- `pnpm-lock.yaml`: resolved dependencies, unchanged. `pnpm-workspace.yaml`: inherited sharp/unrs-resolver build-script restrictions, unchanged; no new workspace app or services.
- `next.config.ts`: empty configuration. `tsconfig.json`: strict types, `@/*` → `src/*`, broad includes with explicit legacy exclusion. `eslint.config.mjs`: Next presets, generated/legacy ignores. `.gitignore`: dependencies, generated output, environment files, root reference checkout.
- `postcss.config.mjs`: Tailwind plugin. `public/*.svg` and app favicon: inherited scaffold assets, not product photography.
- Root approved documents govern renewed work; DAILY_LOG.md is labelled historical. `weby legacy/` is an untouched independent reference at `ab43c19743ffdb2886a19e17d6697853084415a6`, never an active module.

## Gaps and recommended next assignment

No category routes, real catalog, eBay boundary, synchronization, external-data validation, database, admin, authorization, or real merchant contact/policy content. Metadata is shared rather than product-specific. Existing marketing copy overstates integration and needs reconciliation before release. No automated tests or catalog empty/error/loading states. Card motion lacks reduced-motion treatment. These findings do not authorize follow-on implementation.

Recommend a bounded eBay API/listing validation task using representative merchant listings: required fields, variants, URLs, availability/ended behavior, and acceptable data age, before choosing persistence/sync contracts. Keep credentials server-only and imported fields separate from local merchandising. Planning must scope that task; no external service was configured here.
