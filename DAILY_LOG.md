# DAILY_LOG.md

> Historical reference from the prior checkout, retained for evidence only. Entries below are unchanged. They do not define the renewed workflow or prove the current Windows setup. Use DEV_PROCESS.md and TASK_REPORT.md for current execution records.

## 2026-06-11

### Goal

Set up the local development environment on the MacBook Air, scaffold the first version of the unnamed storefront project under the temporary folder name `weby`, and create the first Git/GitHub checkpoint.

### Completed

* Confirmed the project will be developed locally on the MacBook Air.
* Verified the machine is suitable for lightweight web development with Next.js.
* Verified and updated the core development tools:

  * Homebrew `6.0.0`
  * Git `2.54.0`
  * nvm `0.40.5`
  * Node.js `v24.16.0`
  * pnpm `11.5.3`
* Fixed a `.zshrc` syntax issue that prevented the shell configuration from loading.
* Confirmed `nvm` loads correctly after updating `.zshrc`.
* Created the project folder as `~/Developer/weby`.
* Scaffolded a new Next.js project using:

  * TypeScript
  * Tailwind CSS
  * ESLint
  * App Router
  * `src/` directory
  * `@/*` import alias
  * pnpm package manager
* Handled pnpm’s blocked build-script warning by approving the required build packages for the fresh Next.js install.
* Installed project dependencies successfully.
* Added the core documentation files:

  * `BLUEPRINT.md`
  * `DEV_PROCESS.md`
  * `DAILY_LOG.md`
* Updated the global Git username and email so commits use the correct identity.
* Cleared the old GitHub credential issue.
* Set up GitHub authentication through GitHub CLI using browser login.
* Confirmed GitHub authentication works for the current account.
* Created the first Git checkpoint and connected the project to GitHub.

### Tested

* Ran the local Next.js development server with `pnpm dev`.
* Opened `http://localhost:3000`.
* Confirmed the default Next.js starter page loads successfully in the browser.
* Confirmed Git is configured with the correct user identity.
* Confirmed GitHub authentication works through GitHub CLI.

### Notes

* The project is temporarily named `weby`. The public-facing website or brand name can be changed later.
* The project is still at the scaffold stage. No storefront-specific pages or custom folder skeleton have been added yet.
* Node.js `v24.16.0` is working for now. If compatibility issues appear later with Next.js, Prisma, or other tooling, the project can switch to a different Node LTS version through `nvm`.
* GitHub login was handled through GitHub CLI because the GitHub account uses Google login and does not use a normal password for command-line authentication.
* No database, Prisma setup, admin area, or eBay API integration was added today.
* This is a clean stopping checkpoint because the environment is verified, the starter app runs locally, documentation files exist, and GitHub is set up.

### Next Possible Step

Create the first storefront folder skeleton for layout components, product components, mock data, types, and route folders. Then confirm the app still runs locally after the structure change.

## 2026-06-14

### Goal

Create a simple codebase map and begin the first storefront folder skeleton.

### Completed

* Added `CODEBASE_MAP.md` to document the current project structure.

* Confirmed the codebase map should stay factual and reflect the real file structure, not future plans.

* Created the initial storefront folder skeleton:

  * `src/components/layout/`
  * `src/components/product/`
  * `src/data/`
  * `src/lib/`
  * `src/types/`
  * `src/app/about/`
  * `src/app/contact/`
  * `src/app/shop/`
  * `src/app/shipping-returns/`

* Created placeholder files for layout components, product components, mock data, shared utilities, shared product types, and basic route pages.

### Tested

* Ran the file and folder creation commands successfully with no errors.
* Ran `pnpm dev`.
* Confirmed the local development server still runs.

### Notes

* The new files are currently placeholders only.
* No storefront UI, product data, routing content, database setup, admin area, or eBay API integration has been implemented yet.
* `CODEBASE_MAP.md` should be updated whenever the real structure changes.

### Next Possible Step

Start filling the placeholder files with minimal working code, beginning with shared product types, mock product data, and basic product card/grid components.
## 2026-06-14

### Goal

Build the first minimal working storefront using the newly created project structure.

### Completed

* Added shared product type definitions.
* Added temporary mock product data.
* Added a price formatting utility.
* Built reusable product components:

  * `ProductCard`
  * `ProductGrid`

* Built reusable layout components:

  * `Header`
  * `Footer`

* Updated the root layout to use the shared header, footer, and page shell.
* Replaced the default starter homepage with a basic storefront homepage.
* Added basic working route pages:

  * `/shop`
  * `/about`
  * `/contact`
  * `/shipping-returns`

* Added placeholder product cards with mock categories, prices, descriptions, and “Buy on eBay” buttons.

### Tested

* Ran `pnpm dev`.
* Confirmed the local development server runs successfully.
* Confirmed these routes load correctly:

  * `http://localhost:3000`
  * `http://localhost:3000/shop`
  * `http://localhost:3000/about`
  * `http://localhost:3000/contact`
  * `http://localhost:3000/shipping-returns`

* Confirmed the simple storefront works as intended.

### Notes

* The current product data is mock data only.
* The eBay links are placeholder links.
* The storefront is functional but still visually basic.
* No database, admin area, product detail pages, category pages, or eBay API integration has been added yet.

### Next Possible Step

Create individual product detail pages using the existing mock product slugs, then update product cards so clicking the product title/image opens the local product detail page while the “Buy on eBay” button still opens eBay.

## 2026-06-25

### Goal

Start using Codex as a scoped development assistant and continue building the static storefront MVP.

### Completed

- Used Codex for the first time in this project.
- Built or cleaned up the static `/shop` product grid using mock product data.
- Added a minimal dynamic product detail route at `/products/[slug]`.
- Updated product cards so `View Product` links to the corresponding product detail page.
- Kept the implementation plain and functionality-focused.
- Confirmed visual polish should be handled in a separate future session.

### Tested

- `pnpm lint` passed after Codex changes.
- `/shop` loads with mock product cards.
- Product cards display placeholder image, category, title, description, price, and `View Product`.
- `View Product` links to product detail pages.

### Notes

- Codex stayed within the requested scope and did not add database, eBay API, cart, checkout, admin, or account features.
- The product detail page is intentionally minimal for now.
- A future session should focus on visual enhancement after core routing and structure are stable.
- Another future session should add `AGENTS.md` and define a Codex-assisted development workflow for the project.

### Next Possible Step

Create `AGENTS.md` and update the development process so Codex has clear project-specific instructions before larger implementation tasks.

## 2026-06-25

### Goal

Record the Codex documentation and workflow setup for the project.

### Completed

- Created `AGENTS.md` as the project-specific Codex instruction file.
- Revised `AGENTS.md` so it stays stable and does not act as a current-status tracker.
- Updated `DEV_PROCESS.md` to include Codex-assisted development workflow.
- Confirmed `BLUEPRINT.md` remains a product outline and does not need Codex-specific changes.

### Tested

- No app test command was required for documentation-only changes.

### Notes

- No application code was changed in this documentation step.

### Next Possible Step

Use Codex for one small scoped implementation task, likely category pages or product detail page improvement, while following `AGENTS.md` and `DEV_PROCESS.md`.
