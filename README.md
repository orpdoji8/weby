# Weby

Weby is a Next.js App Router storefront scaffold with four mock products, text image placeholders, and disabled “Buy on eBay” buttons. No eBay integration, database, admin, authentication, checkout, or deployment exists. Existing marketing copy describes the intended flow, not implemented integration. `support@example.com` is a placeholder.

The active checkout is `C:\Users\wy829\OneDrive\Desktop\WebsiteY`, tracking `origin/main` at [orpdoji8/weby](https://github.com/orpdoji8/weby). Source lives directly in `src/`. The untouched `weby legacy/` reference is excluded from Git, ESLint, TypeScript, and Tailwind discovery.

## Windows setup

Use Node.js **24.14.1** and pnpm **11.25.0** in PowerShell. `.node-version` records the chosen app runtime; `package.json` pins pnpm and allows Node `>=24.14.1 <25`. The installed Next.js 16.2.9 package requires Node >=20.9.0. Dependency versions and the lockfile are unchanged.

Install Node using your normal installer/version manager. If pnpm is absent, install it with `npm install --global pnpm@11.25.0` (guidance only; global installation was not needed or run here). Verify versions and install:

```powershell
Set-Location 'C:\Users\wy829\OneDrive\Desktop\WebsiteY'
node --version
pnpm --version
pnpm exec node --version
pnpm install --frozen-lockfile
```

Observed here: system/app Node `v24.14.1`, pnpm `11.25.0`. Codex's bundled pnpm launcher itself uses Node `24.22.3`, while package scripts use system Node `24.14.1`. Frozen installation passed; a repeat reported “Already up to date.” Inherited build-script restrictions in `pnpm-workspace.yaml` remain unchanged and work for this baseline.

No environment variables, credentials, database, or external runtime services are required. Installation needs package-registry access. Generated output, dependencies, and environment files are ignored.

## Verified commands

Run from the working directory above:

| Purpose | Command | Verification |
|---|---|---|
| Install | `pnpm install --frozen-lockfile` | Passed; unchanged lockfile |
| Development | `pnpm dev --hostname 127.0.0.1 --port 3001` | Started; `/shop` HTTP 200 |
| Lint | `pnpm lint` | Passed |
| Types | `pnpm typecheck` | Passed; generates route types then runs `tsc --noEmit` |
| Build | `pnpm build` | Passed; four product slugs prerendered |
| Production preview | `pnpm start --hostname 127.0.0.1` | Started on port 3000; browser checks passed |

Visit [development](http://127.0.0.1:3001) or [production preview](http://127.0.0.1:3000) while its server runs. Stop with Ctrl+C. Stop development before building/starting production: both modes write `.next/`. These are local commands, not deployment instructions.

No automated test script/framework exists. Manual checks covered every existing route, product/back links, unknown-slug 404, keyboard activation/focus, desktop 1440×900, and mobile 390×844 / 320×740. See the [accepted WEBY-001 report](docs/tasks/WEBY-001/TASK_REPORT.md) for evidence and limits.

## Project records

- [BLUEPRINT.md](BLUEPRINT.md): approved direction; planned features are not current capabilities.
- [AGENTS.md](AGENTS.md) and [DEV_PROCESS.md](DEV_PROCESS.md): operating instructions and workflow.
- [TASK_PLAN.md](TASK_PLAN.md): current WEBY-002 assignment; the coding agent creates its root TASK_REPORT.md when execution begins.
- [WEBY-001 plan](docs/tasks/WEBY-001/TASK_PLAN.md) and [report](docs/tasks/WEBY-001/TASK_REPORT.md): accepted baseline, 2026-11-28.
- [CODEBASE_MAP.md](CODEBASE_MAP.md): actual modules, data flow, and gaps.
- [DAILY_LOG.md](DAILY_LOG.md): retained historical evidence, not current setup instructions.

Official setup references consulted: [Next.js installation](https://nextjs.org/docs/app/getting-started/installation), [pnpm installation](https://pnpm.io/installation). Installed metadata and the preserved lockfile establish actual project versions; current documentation examples do not authorize upgrades.
