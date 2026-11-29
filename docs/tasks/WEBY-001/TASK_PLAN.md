# WEBY-001 — Establish the active repository and verify the legacy baseline

Assignment revision: r1
Created: 2026-11-27 (America/Los_Angeles)
Status: Accepted
Working folder: `C:\Users\wy829\OneDrive\Desktop\WebsiteY`
Repository: `https://github.com/orpdoji8/weby.git`
Target branch: `main` (verify against the remote before setup)
Known reference commit: `ab43c19743ffdb2886a19e17d6697853084415a6`

## Goal

Make WebsiteY itself the active local checkout of the existing Weby GitHub repository, preserving its history and the approved planning documents. Establish a reproducible Windows development environment, assess the actual legacy storefront, and leave a verified, documented checkpoint committed and pushed to the existing repository.

This is repository setup and baseline assessment, not feature development or redesign.

## Relevant context and decisions

- The owner explicitly chose to continue using `orpdoji8/weby` and make WebsiteY the active local folder.
- WebsiteY currently contains approved `AGENTS.md`, `BLUEPRINT.md`, `DEV_PROCESS.md`, this assignment, and a nested `weby legacy/` reference checkout. At preparation time WebsiteY itself has no Git metadata or application scaffold.
- The legacy checkout is clean at the known reference commit. It must remain unchanged and excluded from the active repository's tracked files.
- Preserve the existing GitHub commit history. Do not replace it with an unrelated initial commit, force-push, or delete/recreate the remote repository.
- The root planning documents supersede the legacy project's product/workflow documents for renewed work. Preserve their contents during repository setup; old instructions must not overwrite them.
- The legacy app uses Next.js, TypeScript, Tailwind, and pnpm. It has four mock products, placeholder imagery, and a disabled product-detail purchase button. These limitations are expected baseline behavior.
- PostgreSQL/Prisma are proposed, hosting is provisional, and eBay integration is planned. None of these services is part of this task.

## Included work

1. Read the root instructions and verify the filesystem, legacy Git status, remote URL, remote branch, and latest remote commit. Record the actual starting state. If the remote advanced, inspect its changes and use the latest compatible state without losing approved local documents; report any material conflict.
2. Establish a history-preserving active checkout directly in WebsiteY. Choose a non-destructive setup method suitable for a nonempty folder. Protect and verify the approved root documents before and after setup. Do not run a checkout/reset operation that overwrites them or removes the legacy folder.
3. Bring the existing application source, assets, package configuration, and lockfile into the active root. Do not create another active application subfolder or scaffold a fresh app.
4. Exclude `/weby legacy/` from the root repository and relevant discovery/build/lint/type-check scans. Check inherited broad TypeScript include patterns in particular so the reference source is not compiled as active application code. Keep generated output, dependencies, secrets, and temporary setup artifacts untracked.
5. Retain the old daily log as clearly identified historical evidence. Replace the obsolete active README and codebase map with accurate current documentation. The approved root blueprint/process/instructions take precedence over their legacy counterparts.
6. Inspect runtime and package-manager compatibility, select and record reproducible versions, and install dependencies using the existing pnpm lockfile. Preserve dependency versions unless a concrete setup blocker requires a narrowly justified change within the current architecture; report any such change. Do not perform a general dependency upgrade.
7. Establish and verify development, lint, type-check, production-build, and production-preview commands. Add a minimal script or configuration adjustment if needed for reproducible baseline checks. Update the operational commands section of AGENTS.md without changing approved policy.
8. Inspect the source and run the legacy app. Verify the existing routes and representative interactions, including mobile behavior. Make only small setup or baseline corrections necessary to run/check the current app; record larger unrelated defects for later tasks.
9. Create CODEBASE_MAP.md and TASK_REPORT.md. Document actual implementation, important dependencies, known gaps, baseline evidence, and a recommended next task. Leave this assignment's requirements and acceptance section for the planning agent.
10. Review the diff, commit task-related changes, and push coherent checkpoints to the existing remote. Record implementation commit/push results and publish the report follow-up as described in DEV_PROCESS.md.

## Excluded work

- New storefront features, category functionality, search, or design changes.
- Replacing mock products with real merchant content or inventing business claims.
- eBay credentials, API integration, listing synchronization, or modifications to seller listings.
- Database/Prisma setup, admin/authentication implementation, CMS, or SiteContent editing.
- Hosting selection, deployment, domain changes, paid services, or production configuration.
- Broad refactoring, dependency modernization, or implementation of future blueprint ideas.
- Changes inside `weby legacy/`, remote-history rewrites, or deletion of unrelated files.

## Acceptance criteria

- **AC-1 — Correct checkout:** WebsiteY is the active Git working-tree root, uses the existing `orpdoji8/weby` origin and `main` branch, and retains the remote's prior history. Source/configuration live directly under WebsiteY.
- **AC-2 — Preserved context:** Approved root planning documents survive setup. AGENTS.md changes are limited to verified setup facts/commands where needed. The legacy reference checkout's HEAD and working-tree status remain unchanged. No legacy files or nested Git repository are staged/tracked by the root checkout, and reference files are excluded from application checks.
- **AC-3 — Reproducible setup:** README documents the chosen runtime/package-manager versions, dependency installation, working directory, development, checks, and production preview. Commands are verified and reflected accurately in AGENTS.md. Required setup does not depend on undeclared credentials.
- **AC-4 — Baseline checks:** Dependency installation, lint, explicit TypeScript checking, and a production build pass. Any failing or unrun required check remains disclosed and prevents reporting full readiness for review.
- **AC-5 — Baseline behavior:** Home, Shop, About, Contact, Shipping & Returns, and all four mock product detail routes load. Product links reach the correct details; unknown product slugs show not-found behavior. Desktop and mobile navigation are usable. Placeholder images and disabled purchase buttons are accurately documented, not represented as completed eBay integration.
- **AC-6 — Useful handoff:** CODEBASE_MAP.md reflects actual source structure, data flow, existing module boundaries, and gaps. TASK_REPORT.md identifies WEBY-001 r1 and provides evidence for each criterion, checks, limitations, and next steps. No unsupported features are claimed.
- **AC-7 — Git checkpoint:** Task changes and report follow-up are committed and successfully pushed to the existing repository, without force-push or unrelated staged changes. The handoff identifies commits, push outcome, and remaining working-tree changes.

## Required verification

- Before/after root-document preservation checks and legacy HEAD/status comparison.
- Root Git top-level, branch, remote, history continuity, tracked-file inspection, and legacy ignore verification.
- Dependency installation with the preserved lockfile; inspect and explain any necessary lockfile change.
- Lint, explicit type check, production build, and startup of a local preview.
- Browser checks at representative desktop and mobile sizes, route/navigation checks, unknown slug behavior, and relevant console errors. Distinguish independently observed behavior from source inspection.
- Complete diff review and repository hygiene checks before committing; verify the pushed remote revision.
- This task does not require introducing a testing framework just to test the scaffold. Record meaningful existing behavior and gaps for future test work.

## Documentation updates

- Create CODEBASE_MAP.md from actual implementation.
- Create TASK_REPORT.md using DEV_PROCESS.md's template, with dated execution rounds.
- Replace the starter README with accurate Windows setup and project status.
- Update AGENTS.md's setup status and exact verified commands.
- Clearly identify retained legacy daily-log material as historical.
- Do not change BLUEPRINT.md, DEV_PROCESS.md, or this assignment's requirements without an explicit revised assignment.

## Operational boundaries

- Dependency installation and minimal setup/configuration corrections are authorized. Material architecture changes or new runtime services are not.
- Optional codex-workers delegation is permitted under AGENTS.md. The coding agent remains responsible for review and verification. Delegation is not required.
- Git: standing authorization to commit and push task-related checkpoints to `origin/main`. No mandatory pull request or task branch. No force-push or history replacement.
- Deployment: not authorized by this assignment.
- Keep credentials out of files, reports, and worker context. If authentication prevents pushing, report the blocker and finish independent in-scope work.
- Do not mark work accepted. Report Ready for review only with required evidence; otherwise identify what remains In progress or Blocked.

## Assignment revision history

- 2026-11-27 — r1: Initial assignment, following owner approval to use WebsiteY as the active local folder for the existing GitHub repository.

## Review rounds

### Planning review — 2026-11-28

Reviewed assignment r1, TASK_REPORT.md, CODEBASE_MAP.md, README.md, approved workflow/blueprint, and the implementation diff from the legacy baseline through `475d0b47267774a0d334e818b2cf09aff3f85f68`.

- Recommendation: accept WEBY-001 r1. No blocking findings identified in the reviewed changes.
- Independently verified: WebsiteY is the root checkout on main; the original history is retained; the remote main hash matches the report-only follow-up `475d0b4`; working tree was clean before this review. The legacy checkout remains clean at `ab43c19`, is ignored, and has no tracked root entries. Lockfile and workspace policy are unchanged. Blueprint, process, and assignment hashes matched the reported preservation hashes before these planning edits.
- Independently reran `pnpm lint` and `pnpm typecheck`: both passed. `git diff --check` passed. Observed Node 24.14.1 and pnpm 11.25.0 match setup documentation. Reviewed the complete application/configuration delta and current source structure against the codebase map.
- Source changes are limited to setup isolation, runtime/package-manager metadata, the type-check script, mobile header stacking, and removal of the unreadable inherited dark-background override. These fit the authorized baseline corrections.
- Production build, dependency-install, browser route/responsive/keyboard, and runtime-preview results are supported by the coding agent's detailed execution report; this planning review did not independently repeat them. No new code changes or unresolved findings warranted repeating the full baseline suite.
- AC-1, AC-2, and AC-7 are independently corroborated; AC-3 and AC-6 documentation is consistent with inspected setup/source; AC-4 has independently passing lint/type checks plus reported install/build evidence; AC-5 relies on reported browser evidence and supporting source inspection.
- Corrected the blueprint's stale introductory claim that companion documents had not yet been composed. No product requirements changed. Earlier pending publication statements in TASK_REPORT.md are historical and explicitly superseded by its publication checkpoint; the follow-up push was independently confirmed here.
- Existing mock content, disabled purchase flow, marketing copy that describes intended integration, missing reduced-motion treatment, and other recorded gaps remain future work, not newly introduced regressions or claims of release readiness.
- Owner acceptance remains pending. Do not archive or start another implementation assignment until the owner decides the next step.

## Owner acceptance

Accepted by the owner on 2026-11-28: WEBY-001 r1. Acceptance covers the verified mock-storefront baseline and documented limitations, not completion of the full MVP or deployment readiness. Implementation commit: `6b44c2321e62f3170fdf88ce08f3363fbb04f8c0`; execution-report follow-up: `475d0b47267774a0d334e818b2cf09aff3f85f68`; planning review: `6da3edb462920e57a09561be2f74644b47a3d677`.
