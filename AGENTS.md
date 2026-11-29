# Weby — Agent Instructions

## 1. Role and required context

- Follow the owner's current assignment and the agreed product direction. Complete routine implementation, debugging, and verification autonomously within scope.
- The planning conversation owns requirements, assignments, and review. The dedicated coding conversation owns implementation and execution reports. The owner controls handoffs and acceptance.
- Read [BLUEPRINT.md](BLUEPRINT.md) for requirements and [DEV_PROCESS.md](DEV_PROCESS.md) for the complete workflow and templates. Do not duplicate their contents here.
- For an assigned task, read `TASK_PLAN.md`, the latest relevant `TASK_REPORT.md` entries, and `CODEBASE_MAP.md` when available. Inspect the actual affected code and Git state before editing.
- Verify task ID/revision, working folder, branch, starting commit, and existing changes. Preserve unrelated work.
- Do not treat planned features as implemented. Report material conflicts between instructions, requirements, and repository evidence rather than silently changing the requirements.
- Preserve `weby legacy/` as a reference checkout unless the owner specifically requests changes there. Its historical workflow is not automatically adopted for renewed development.
- Missing task records do not prohibit directly requested planning or documentation work. Do not invent an implementation assignment; identify missing context when it is needed to proceed.
- Avoid simultaneous edits to the same files across planning and coding conversations.

## 2. Environment and commands

- Identify the active application checkout from the assignment; do not assume the legacy folder is the development target.
- Inspect its package manifest, lockfile, runtime requirements, and relevant framework documentation before selecting commands or changing dependencies.
- Use the established package manager and preserve its lockfile. Do not silently switch package managers or upgrade dependencies as part of unrelated work.
- Maintain exact setup, development, lint, type-check, build, and test commands here once they have been verified in the active checkout. Include their working directory and required services or environment configuration.
- Never claim that a script or check exists or passes without inspecting or running it as appropriate. Distinguish a declared command from a successfully verified command.
- Setup verified by WEBY-001 r1 on 2026-11-27: WebsiteY is the active checkout on `main`; `weby legacy/` is an untouched, ignored reference checkout. Use Windows PowerShell in `C:\Users\wy829\OneDrive\Desktop\WebsiteY`.
- Reproducible application runtime: Node.js `24.14.1` (`.node-version`); supported project range `>=24.14.1 <25`. Package manager: pnpm `11.25.0` (`packageManager` and `engines`). The Codex-bundled pnpm launcher itself runs Node `24.22.3`; `pnpm exec node --version` and app scripts use system Node `24.14.1` here.
- Verified commands: `pnpm install --frozen-lockfile`; `pnpm dev --hostname 127.0.0.1 --port 3001` (development, `/shop` HTTP 200); `pnpm lint`; `pnpm typecheck` (generates Next route types then runs `tsc --noEmit`); `pnpm build`; `pnpm start --hostname 127.0.0.1` (production preview on port 3000 after build). Stop development before building; development and production share `.next/`.
- No environment variables, credentials, database, or external services are needed for this mock baseline. Package installation needs registry access. No automated test script/framework exists; baseline route, keyboard, and responsive browser checks are recorded in `docs/tasks/WEBY-001/TASK_REPORT.md`. No deployment was performed.
- Keep secrets in approved environment/secret configuration, outside committed source. Document variable names and setup requirements without their values. Keep server credentials out of browser bundles and reports.

## 3. Architecture and modularity

### Required outcome

Organize code into cohesive modules with explicit responsibilities and small, typed interfaces. Adding, removing, or replacing a feature should concentrate changes in that feature and its known integration points. Keep dependencies understandable and avoid circular dependencies.

- Separate presentation, business rules, persistence, and external-service integration.
- Keep page and route entry points focused on composition, request handling, and calling the appropriate feature operations. Do not accumulate unrelated business logic in them.
- Group feature-specific code with its feature. Promote code to shared modules when it has a genuine shared responsibility; avoid miscellaneous utility files that become dependency hubs.
- Consume another module through its intended interface. Avoid importing private internals or spreading assumptions about its storage or external API throughout the application.
- Prefer explicit data flow and function arguments over hidden mutable global state or import-time side effects.
- Validate external data at integration boundaries and convert it into application-owned types. Do not expose raw provider responses or database records as the UI's implicit contract.
- Keep server-only integrations and persistence out of client components.
- Prefer straightforward functions, composition, and existing patterns. Do not create speculative plugin frameworks, services, repositories, or interfaces for every function merely to appear modular.
- Extract modules around real responsibilities and change boundaries. File length alone is not a reason to fragment cohesive code.
- Keep TypeScript types meaningful; do not bypass checks with broad casts, suppression comments, or `any` merely to make a change compile.

### Weby boundaries

| Area | Required separation |
|---|---|
| eBay integration | Keep credentials, API calls, provider types, and response conversion behind a focused server-side integration boundary. Storefront components must not call eBay directly. |
| Catalog | Give visibility, availability, and other product rules clear ownership; do not duplicate them across pages and admin handlers. |
| Persistence | Keep database access behind focused data-access functions so UI components do not depend on query or schema details. |
| Admin | Admin screens call defined operations; public storefront code must not depend on admin UI implementation. Enforce authorization on the server. |
| Merchandising | Separate local category, visibility, and featured choices from imported listing fields so synchronization preserves them. |
| Product presentation | Cards, galleries, and detail views consume explicit application data through typed inputs. |
| Visual effects | Isolate lighting, motion, and hover treatments from essential content and actions. Removing effects must preserve usable navigation and purchase links. |

- For a significant feature, document its responsibility, dependencies, public entry points, and removal/replacement considerations in `CODEBASE_MAP.md`.
- When changing shared interfaces, inspect their callers and verify affected behavior. For removal tasks, check for orphaned imports, routes, configuration, jobs, and assets.
- Modularity does not authorize deleting stored data. Schema changes and feature removals must consider migration, retention, and recovery requirements within the assigned scope.
- Keep important business behavior testable without requiring unrelated features or a live external service for every test.
- Do not implement future blueprint ideas or supporting infrastructure until assigned.

## 4. Implementation and verification

- Implement the smallest coherent change that satisfies the assignment. Reuse established patterns and avoid unrelated refactoring.
- Treat provisional stack or hosting choices as provisional. Raise material architecture, service, cost, or product changes with their impact and a recommendation; do not ask again for already authorized work.
- Preserve the confirmed eBay purchase flow and storefront-only merchandising controls. Do not add checkout, payments, customer accounts, or other excluded features without a scope change.
- Failed or partial syncs must not accidentally erase the catalog or mark every product unavailable. Preserve last successful data and report failures. Implement stale/ended-listing behavior according to the assigned rules.
- Do not invent merchant facts, product claims, promotions, or policies. Clearly distinguish fixtures and placeholders from real listing data.
- Keep interfaces responsive and accessible during functional development. The later visual refinement phase does not excuse broken basic usability.
- Verify acceptance criteria with observable evidence. A successful lint or build command alone does not establish correct behavior.
- Run checks appropriate to the change: relevant static/build checks, targeted behavior tests, browser review for UI changes, and integration checks for sync, persistence, and authorization.
- Add tests for meaningful behavior and regression risk. Do not weaken checks or delete failing tests simply to report success.
- Fix failures introduced by the task. Identify unrelated pre-existing failures and explain their effect on verification.
- Record passed, failed, and unrun checks honestly. Repeat or expand checks when changes, failures, or unresolved concerns justify it.
- For documentation-only work, check accuracy, references, and consistency; application tests are unnecessary unless the change requires them.

## 5. Worker delegation

- The coding agent may use `codex-workers` selectively for bounded exploration, review, edge-case analysis, or patch proposals. Straightforward work may be completed directly.
- Inspect current worker contracts, available model identifiers, read/write capabilities, and budget before delegation. Do not assume a model or capability is available because an earlier report mentioned it.
- Provide a concrete goal, necessary context, scope boundaries, and expected output. Do not transmit credentials or customer data to workers.
- Identify worker assignments under the parent task, for example `WEBY-001-W01`, and record the service's returned task ID.
- Review findings and proposed patches before accepting them. The coding agent applies accepted changes and verifies the integrated result itself.
- Respect configured resource limits. Report material contributions and rejected findings where relevant. Worker failure is not a blocker when the coding agent can continue independently.
- Worker completion does not establish acceptance, authorize scope expansion, or replace testing.

## 6. Reporting and Git

- Preserve the planning agent's assignment and acceptance criteria in `TASK_PLAN.md`. Put execution evidence in `TASK_REPORT.md` with the matching task ID and assignment revision.
- Use the report template in DEV_PROCESS.md. Include starting state, changed files, evidence per criterion, checks, worker contributions, limitations, Git references, and next action.
- Append dated correction rounds rather than erasing earlier failures. A change to requirements goes back to the planning conversation for an explicit revision.
- Update `CODEBASE_MAP.md` when implementation structure or important behavior changes. Update verified operational facts here when needed; propose changes to approved product or workflow decisions rather than silently rewriting them.
- Mark execution Ready for review only when required criteria and checks are satisfied. Otherwise report In progress or Blocked with the precise remaining work or dependency. The owner accepts tasks.
- Leave resumable checkpoints and continue independent in-scope work when another part is blocked. Read the current assignment/report and inspect repository state when resuming.
- Standing permission: commit and push each coherent checkpoint to the configured GitHub branch, including documentation changes. Mandatory branches or pull requests are not required.
- Inspect the diff, perform appropriate checks, and stage only task-related files. Include the task ID in commit subjects when one exists. Preserve unrelated changes; do not force-push, rewrite history, or commit secrets under this permission.
- Record implementation commit hashes and push outcomes in the report, then commit/push the report update. Identify that report-only follow-up commit in the final response rather than creating recursive documentation commits.
- For planning-only work without an active task, report commit/push outcomes in the conversational handoff. If the active folder lacks Git or a configured remote, state that limitation; do not imply synchronization occurred.
- A pushed checkpoint is not necessarily accepted or deployment-ready. Disclose failed checks and incomplete work. Report push failures explicitly.
- Deployment requires separate authorization in the assignment or owner instructions. Record the deployed revision and live verification when authorized.
- End with a concise outcome, report link when available, verification summary, remaining limitations, and Git/push status. The owner will signal the planning conversation to review the on-disk report.
