# Weby — Development Process

Approved through section-by-section discussion on 2026-11-26.

## 1. Working style and roles

Develop through coherent, reviewable tasks without an artificial calendar deadline. Each task has a stable ID, clear scope, acceptance criteria, and verification evidence. Product scope and development phases live in BLUEPRINT.md rather than being duplicated here.

- **Owner:** sets priorities, resolves business questions, approves direction, adjusts and relays prompts, and accepts completed work.
- **Planning agent:** discusses and challenges decisions, maintains approved direction, prepares assignments, and reviews results and actual implementation where accessible.
- **Dedicated coding agent (GPT-6.1 Sol):** owns assigned implementation from repository inspection through verification and handoff. Makes routine technical choices within scope and returns material product, service, or architectural decisions for discussion.
- **Optional codex-workers:** perform bounded supporting assignments when useful. The coding agent reviews outputs and proposed patches, applies accepted changes, and verifies the integrated result. Worker completion is not task acceptance.

The owner controls handoffs between the two conversations. Avoid simultaneous edits to the same files. Delegation is optional, not a required step for every task. Suitable worker assignments include tracing behavior, targeted diff review, edge-case analysis, and contained patch proposals. Give workers only necessary context, without credentials or customer data. Respect configured budgets; report material contributions. Continue directly when a worker fails and the coding agent can complete the work itself.

At planning time, the connected codex-workers service reported read-only contracts, coordinator review, and a $1 daily budget. Verify current configuration, contract requirements, and available model identifiers before use; intended Luna/Qwen availability has not yet been verified. These observations are not permanent service settings.

## 2. Document responsibilities

| Document | Authoritative for | Maintainer |
|---|---|---|
| BLUEPRINT.md | Approved requirements, scope, design direction, architectural decisions, provisional choices | Planning agent following owner decisions |
| DEV_PROCESS.md | Handoff, review, acceptance, and release workflow | Planning agent following owner decisions |
| AGENTS.md | Concise operating instructions, conventions, verified commands, document links | Planning agent drafts; coding agent maintains verified technical facts and commands |
| CODEBASE_MAP.md | Actual routes, components, data flows, integrations, and known implementation gaps | Coding agent after relevant changes |
| TASK_PLAN.md | Active assignment, revision history, acceptance criteria, review findings, acceptance decision | Planning agent |
| TASK_REPORT.md | Starting state, execution rounds, changes, evidence, checks, workers, limitations, Git references | Coding agent |
| docs/tasks/WEBY-NNN/ | Completed task's plan and report, preserved together | Planning agent archives after review |

The plan and report must identify the same task ID and assignment revision. Detailed execution evidence belongs in the report; the plan references it during review. The coding agent does not silently change requirements or acceptance criteria.

Update documentation when its subject changes, without rewriting unrelated documents. Code establishes what exists; the blueprint establishes intended behavior. Surface conflicts rather than silently treating implementation as an approved requirement change.

The legacy checkout and daily log are historical references. Old workflow rules are not automatically adopted for the renewed project. Keep material worker contributions in the parent report rather than creating a permanent document for every worker call.

## 3. Planning and task preparation

1. Choose one coherent outcome, small enough to review and meaningful enough to verify.
2. Inspect relevant repository evidence, approved direction, current implementation map, and previous accepted work.
3. Assign the next task ID, revision, and creation date.
4. Write the assignment with location, starting state, goal, scope, exclusions, context, acceptance criteria, checks, and documentation obligations.
5. Specify operational boundaries and carry forward standing permissions. Do not repeatedly request permission already granted.
6. Prepare a handoff prompt referencing the exact task ID and revision. The owner may adjust it; material adjustments must also be reflected in the assignment.

Acceptance criteria describe observable outcomes, not merely edited files or executed commands. Example: hidden products remain absent from the public catalog and preserve their visibility setting after an eBay sync.

### Identifiers and revisions

- Task IDs: `WEBY-001`, `WEBY-002`, and so on; sequential, permanent, never reused.
- Assignment revisions: `r1`, `r2`, and so on. Increment when agreed requirements change; record what changed and why.
- Optional worker references: `WEBY-001-W01`. Record the service's actual task identifier alongside this local reference.
- Commit subject: `WEBY-001: Describe the checkpoint`.
- Dates: `YYYY-MM-DD` in America/Los_Angeles; include time and offset when necessary to distinguish rounds.
- Record creation and acceptance dates plus relevant commit hashes. Task IDs are separate from application release versions.

### TASK_PLAN.md template

```markdown
# WEBY-NNN — Task title

Assignment revision: r1
Created: YYYY-MM-DD
Status: Draft | Ready | In progress | Ready for review | Accepted | Blocked
Working folder:
Repository / branch:
Expected starting revision:

## Goal
## Relevant context and decisions
## Included work
## Excluded work
## Acceptance criteria
- AC-1:
## Required verification
## Documentation updates
## Operational boundaries
Dependencies/services:
Worker delegation:
Git: commit and push coherent checkpoints under standing permission.
Deployment: specify separately.
## Assignment revision history
## Review rounds
Reference dated execution rounds in TASK_REPORT.md; distinguish independently
verified evidence from reported results.
## Owner acceptance
Decision, date, accepted revision, and any explicitly accepted limitations.
```

## 4. Handoff and implementation

1. The owner sends the assignment to the coding conversation, authorizing execution within its scope and permissions.
2. The coding agent reads applicable instructions and the assignment, verifies the working folder, branch, Git status, and relevant source, and preserves unrelated work. Report mismatches that prevent safe execution.
3. Implement the complete assigned outcome, including routine debugging, verification, and corrections. Do not stop for approval at every edit or expand into unrelated improvements.
4. Delegate selectively through codex-workers when useful. Review outputs before integrating them and verify the result.
5. Raise material changes with the reason, impact, and recommended resolution. Continue independent in-scope work while waiting.
6. Write TASK_REPORT.md and report readiness when criteria and required checks are satisfied. The coding agent never accepts its own task.

If the owner changes the assignment after execution starts, explicitly relay the change to the coding conversation. A silent file edit is not sufficient notification.

## 5. Verification and completion report

| Change | Expected evidence |
|---|---|
| Documentation | Accuracy, consistency, valid references, planned/implemented distinctions |
| Application code | Relevant lint, type, build, and behavior checks |
| Interface | Browser review at relevant sizes, keyboard use, applicable loading/empty/error states |
| Database, sync, admin | Relevant integration checks for permissions, data preservation, and failure handling |
| Release | Production build and deployed customer/merchant journey checks |

Exact commands belong in AGENTS.md once verified against the working environment.

- Verify outcomes: a passing build alone does not demonstrate business behavior.
- Add proportionate automated tests for meaningful behavior and regression risks; avoid tests that merely duplicate implementation.
- Fix failures introduced by the task. Identify unrelated existing failures and explain their impact on confidence.
- Distinguish passed, failed, and not run. Missing credentials or access do not make an unrun check pass.
- Worker findings support verification; the coding agent owns the integrated result.
- Repeat or broaden checks only when new changes, failures, or unresolved concerns justify it.

### TASK_REPORT.md template

```markdown
# WEBY-NNN — Execution report

Assignment revision: r1
Status: In progress | Ready for review | Blocked

## Execution round 1 — YYYY-MM-DD
### Starting state
Working folder, branch, starting commit, relevant pre-existing changes.
### Outcome and changed files
### Acceptance evidence
| Criterion | Result | Evidence |
|---|---|---|
| AC-1 | Met / Unmet / Unverified | Specific observation or reference |
### Checks
Commands/manual checks, results, and checks not run with reasons.
### Worker contributions
Local/service task IDs, purpose, findings, accepted/rejected contributions.
### Limitations and decisions needed
### Git checkpoint
Commit hash, summary, verification, push outcome, remaining uncommitted changes.
### Next action
```

Append dated correction rounds, preserving earlier results and their assignment revisions. Keep the conversational completion message concise and point to the report. A report-only follow-up commit is identified in the final message as described in Section 7.

## 6. Review and acceptance

1. The coding agent saves its report and tells the owner it is ready. The owner signals the planning agent, which reads TASK_REPORT.md directly; no report copy/paste is required.
2. The planning agent reviews against the assignment and inspects relevant diffs, files, evidence, and running behavior where accessible. State verification limitations.
3. If criteria and evidence are sufficient, recommend acceptance to the owner. Return in-scope defects or missing verification as a correction request. Record broader improvements separately rather than silently expanding the task.
4. Corrections to satisfy existing criteria keep the task ID and assignment revision, with dated report/review rounds. Changed requirements increment the assignment revision or become a separate task when appropriate.
5. The owner decides acceptance. The planning agent records the decision, date, and explicitly accepted limitations. A scope reduction must be documented, not hidden by removing failed criteria.
6. Archive TASK_PLAN.md and TASK_REPORT.md together under `docs/tasks/WEBY-NNN/` before replacing the active records.

Task acceptance does not itself authorize deployment. Review is proportional to correctness, agreed behavior, and material risks; optional polish does not indefinitely block acceptance.

## 7. Git, previews, and releases

The owner grants standing permission to commit and push after each coherent work checkpoint, including planning documentation changes. Mandatory task branches and pull requests are not required. Use the configured working branch; identify the active checkout explicitly and preserve the legacy checkout as reference.

Before committing, inspect the diff, run appropriate checks, and stage only task-related files. Preserve unrelated work. Include the task ID in the commit subject when one exists. Do not force-push, rewrite history, or commit secrets under this permission. Failed checks must be disclosed; a checkpoint containing incomplete work must not be represented as verified or accepted.

Push checkpoints to the configured GitHub remote and branch. Record the commit hash, change summary, verification results, and push outcome in TASK_REPORT.md. If pushing fails, record the failure and report that the checkpoint is not synchronized.

A commit cannot contain its own hash. Record an implementation commit and its push outcome in a subsequent report update, then commit and push that documentation update. Identify the report-only follow-up commit and push outcome in the final conversational handoff; do not create an endless series of commits recording themselves. For planning-only checkpoints without an active task, include the commit and push outcome in the planning agent's handoff. If no active Git checkout/remote has been established, explicitly report that limitation rather than implying synchronization occurred.

Review interface changes through local or hosted previews. Deployment is separately authorized by the assignment or owner instructions. Before release, complete appropriate checks and establish a recovery approach. Record the deployed commit, environment, live verification, and remaining issues.

## 8. Blockers, changes, and continuity

- Explain precisely what is blocked, why, what was attempted, and the smallest decision or input needed.
- Continue independent work within the assignment.
- Keep requirement changes explicit: revise the assignment and notify the coding conversation.
- Leave resumable checkpoints in TASK_REPORT.md: completed and unfinished work, checks, Git state, and next action.
- On resuming, read the current assignment/report and inspect actual repository state before continuing.
- An interrupted session is not a completed task. Isolating a bug or writing a next step is progress, not automatic completion of an implementation assignment.
