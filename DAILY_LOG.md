# DAILY_LOG.md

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
