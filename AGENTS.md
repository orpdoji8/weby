# AGENTS.md

# Weby Storefront — Codex Instructions

## Project Purpose

Weby is a Next.js App Router storefront MVP for presenting products in a clean branded shopping experience.

The intended long-term purchase flow is:

Customer visits website -> browses products -> views product detail page -> clicks "Buy on eBay" -> completes purchase on eBay.

The project currently uses static mock product data only.

## MVP Boundary

Keep the MVP simple and functional.

Current MVP work may include static pages, mock product data, product cards, product grids, product detail pages, simple navigation, and light styling consistent with the existing storefront.

Do not add checkout, cart, customer accounts, direct payment processing, authentication, admin area, database, Prisma, eBay API integration, environment variables, or secrets unless the user explicitly asks for that specific task.

Do not install new dependencies unless the user explicitly approves.

Do not perform a major visual redesign unless the task is specifically a design or polish task.

## Stage And Status Source Of Truth

`AGENTS.md` is not the source of truth for current implementation status.

`DAILY_LOG.md` is the source of truth for latest completed work, recent decisions, testing notes, and next possible step.

`CODEBASE_MAP.md` is the source of truth for the current real file structure.

`BLUEPRINT.md` is the source of truth for product direction, MVP boundary, and long-term scope.

If `AGENTS.md` conflicts with `DAILY_LOG.md` or `CODEBASE_MAP.md` about current project status, prefer `DAILY_LOG.md` and `CODEBASE_MAP.md`.

## Files To Read Before Starting Work

Before making changes, read the relevant parts of:

- `AGENTS.md` for Codex workflow rules, restrictions, and reporting expectations.
- `BLUEPRINT.md` for product direction and long-term scope.
- `DEV_PROCESS.md` for workflow rules.
- `DAILY_LOG.md` for recent decisions and current stage.
- `CODEBASE_MAP.md` for the actual file structure.
- The specific source files related to the requested task.

## Generally Safe Task Types

These task types are usually safe when they match the user's requested goal:

- Improve static storefront pages.
- Add or refine mock product data.
- Improve product card, product grid, and product detail UI.
- Add small route pages that fit the MVP.
- Make light styling improvements consistent with the current design.
- Fix TypeScript, lint, layout, or navigation issues.
- Update documentation to match real changes.

Prefer small, scoped, reversible changes.

## Restricted Task Types Unless Requested

Do not start these unless the user explicitly requests the specific task:

- Database or Prisma setup
- eBay API integration
- Admin area or admin login
- Authentication
- Customer accounts
- Cart or checkout
- Direct payment processing
- Environment variables or secrets
- New dependencies
- Large redesigns
- Deployment setup
- Large refactors unrelated to the requested goal

## File Change Rules

Touch only files needed for the current goal.

Do not edit application code during documentation-only tasks.

Do not rewrite unrelated documentation.

Preserve existing project style and naming conventions.

Use TypeScript for application code.

Use existing mock data and product components where reasonable.

## Testing Rules

Run the smallest useful check for the change.

For application code changes, run `pnpm lint` when available.

For documentation-only changes, do not run app commands unless needed.

If a check is not run, state that clearly in the final response.

## Documentation Update Rules

Update `CODEBASE_MAP.md` when important files, folders, routes, components, data files, API files, or database files are added, removed, renamed, or meaningfully changed.

Update `DAILY_LOG.md` when the user asks for a session log update or when a completed work session should be recorded.

Update `AGENTS.md` only when Codex workflow rules, restrictions, or agent instructions change.

Keep documentation concise, factual, and based on the real codebase.

## Final Response Rules

End each task with a concise summary.

Include:

- Exactly which files changed.
- What changed in each file.
- Which checks were run and whether they passed.
- Any important limitations or next-step notes.

Do not claim features exist unless they are implemented.
