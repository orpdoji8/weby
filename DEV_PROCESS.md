# DEV_PROCESS.md

# eBay-Integrated Storefront Project — Development Process

## 1. Project Working Style

This project is a family/request-based project, so it does not follow a strict calendar timeline.

Progress is session-based. Each work session should focus on one realistic goal that can be completed, tested, or documented during that session. Some sessions may only create files or clarify structure. Other sessions may complete a full page or feature.

The goal is steady, clean progress without forcing artificial deadlines.

## 2. Core Development Rule

Each session should follow this pattern:

1. Pick one small goal.
2. Identify the files that need to be touched.
3. Make the smallest useful change.
4. Test what changed.
5. Record the result in `DAILY_LOG.md`.
6. Stop when the session has a clear checkpoint.

A session is successful if it leaves the project in a clearer, safer, or more functional state.

## 3. Core Project Files

The project should maintain five main documentation files:

- `BLUEPRINT.md` — product vision, feature scope, architecture, and long-term direction.
- `DEV_PROCESS.md` — human development workflow and project rules.
- `DAILY_LOG.md` — dated session history and checkpoints.
- `CODEBASE_MAP.md` — current real file structure and file purposes.
- `AGENTS.md` — Codex/project-agent instructions and restrictions.

No separate daily progress files are needed. All session updates should go into `DAILY_LOG.md`.

## 4. Daily Log Format

Each development session should add one entry to `DAILY_LOG.md`.

Suggested format:

```md
## YYYY-MM-DD

### Goal
Briefly describe what this session was trying to accomplish.

### Completed
- List what was actually completed.

### Tested
- List what was tested and the result.

### Notes
- Record problems, decisions, or unfinished thoughts.

### Next Possible Step
- Suggest one practical next step.
```

The daily log should stay factual. It should not become a long essay.

## 5. Development Priorities

The project should prioritize:

1. A clean branded storefront experience.
2. Simple modular code.
3. Product/category structure that can grow later.
4. A working eBay redirect purchase flow.
5. Clear documentation after each session.

The project should avoid unnecessary complexity during the MVP stage.

## 6. MVP Boundary

The MVP should focus on this flow:

Customer visits website → browses products → views product detail page → clicks “Buy on eBay” → completes purchase on eBay.

The MVP should not include:

- Native checkout
- Shopping cart
- Customer accounts
- Payment processing
- Reviews
- Advanced inventory automation
- Complex multi-seller support

These can be considered later after the basic site works.

## 7. Recommended Build Order

The project should generally be built in this order, but not on a fixed timeline:

1. Documentation setup
2. Project scaffold
3. Static homepage
4. Static product grid
5. Static product detail page
6. Category structure
7. Database setup
8. Admin skeleton
9. eBay API research and connection
10. eBay listing import/sync
11. Production polish
12. Deployment

This order can change if the project needs change.

## 8. Testing Rule

Every feature should have a simple test checklist before the session ends.

Examples:

- Does the local dev server start?
- Does the page load without errors?
- Does navigation work?
- Does the product card display correctly?
- Does the eBay link open the correct listing?
- Does the admin action update the database?
- Does the sync fail safely if the API is unavailable?

If something is not tested, record that clearly in `DAILY_LOG.md`.

## 9. File Change Rule

Avoid changing too many files at once.

For each session, prefer touching only the files needed for the current goal. This makes debugging easier and keeps the project understandable.

When asking for help with bugs, provide:

- The error message
- The files recently changed
- The command that caused the problem
- Screenshots if the issue is visual

## 10. Git Rule

Use Git as a safety checkpoint system.

After a working change:

```bash
git add .
git commit -m "Describe the completed change"
```

Push when appropriate, especially before deployment or moving between computers.

Do not commit secrets, `.env` files, API keys, tokens, or private credentials.

## 11. Environment and Secrets Rule

eBay API credentials and other secrets should be stored in environment variables only.

Example:

```env
EBAY_CLIENT_ID=
EBAY_CLIENT_SECRET=
EBAY_REDIRECT_URI=
DATABASE_URL=
```

Never hardcode credentials into source files.

## 12. Design Rule

The design should be inspired by clean retail websites such as Alpine Swiss, but it should not directly copy another brand.

Target visual style:

- Clean white or light background
- Product-focused layout
- Large clear product images
- Simple category navigation
- Professional retail typography
- Strong call-to-action buttons
- Trust-focused footer pages

## 13. Stopping Rule

A session can stop when any of the following is true:

- A small feature works.
- A bug has been isolated.
- A document has been improved.
- A technical decision has been made.
- The next step is clearly written down.

The project does not need to force large progress every day.

## 14. Codex-Assisted Development Rule

Codex may be used for scoped implementation, review, debugging, or documentation tasks.

Before Codex starts, the human should define the goal, boundaries, and restricted areas. Codex prompts should be narrow and should mention the files or feature areas in scope when possible.

Do not ask Codex to build broad features without checkpoints. Review Codex changes before accepting or committing them.

For code changes, run the smallest useful check, usually `pnpm lint` when available. For documentation-only changes, no app command is required unless needed.

Codex should summarize changed files, checks run, and limitations.

`AGENTS.md` should stay relatively stable and should only be updated when Codex workflow rules, restrictions, or agent instructions change.
