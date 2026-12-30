# Engineering standards

## Code and review
Implementation sessions follow the guided pair-programming agreement in LEARNING.md. Teach concepts/reasoning before and during small increments, give the owner coding opportunities and use meaningful understanding checkpoints. OpenSpec designs/tasks must capture that learning path and ownership; completed code alone is not evidence of owner understanding.

Use TypeScript strict mode where practical, explicit contracts, runtime validation at trust boundaries and clear module responsibilities. Keep engine logic pure where possible and inject environment dependencies. Avoid `any` without justification. Prefer small functions and meaningful names. Adopt formatter/linter and lockfile after tooling approval. Do not over-abstract before a second real use case.

## Code organization and formatting

Owner preference (2026-12-30): keep substantial feature state, derived data and event handlers in feature-local hooks/use-*.ts files with use-prefixed exports (for example useWorkflowEditor and useNodeLibrarySearch). Components compose/render and call these hooks. Built-in useContext/useState may stay local when wrapping them would add no responsibility; pure helpers are ordinary functions. A custom hook reuses logic and still gives each caller its own state; it is not a shared store.

The web app uses Prettier for syntax formatting and @stylistic/padding-line-between-statements for blank lines between statements/declarations, with consecutive import/directive exceptions. The rule is an error, consistent with lint --max-warnings=0. Preserve Next/React/TypeScript rules; do not replace them with a full stylistic preset. Web Prettier options are 2-space indentation, semicolons, double quotes, trailing commas, 80 columns and LF line endings per .gitattributes. Generated/environment files, documentation and approved design exports are outside the formatting scope.

From the root: pnpm lint:fix applies ESLint fixes; pnpm format runs Prettier then ESLint fixes; pnpm format:check checks Prettier; pnpm lint checks padding and code rules. If pnpm is absent, use the README's pinned npm exec prefix, which adds pnpm to the script PATH. Keep formatting-only edits behavior-preserving and verify idempotence when changing formatter configuration.

## Git workflow

Owner-authorized checkpoint (2026-12-30): save/push the existing feature/canvas-ui work, integrate it into develop (corrected explicitly from main), and create feat/build-local-workflow-graph from develop. Leave main untouched. This specific instruction overrides the from-main branch-base rule below for this checkpoint; it does not authorize future automatic commits/pushes or a permanent branching-policy change.

Keep main as the reviewed integration branch. Create a separate branch from the current main for each feature or maintenance increment: feat/<short-name>, fix/<short-name> or chore/<short-name>. Match OpenSpec change names where practical (for example feat/build-editor-workspace-shell). Finish or deliberately set aside current work before switching; never discard owner changes. Commit small, coherent steps with descriptive messages; branch switching does not save uncommitted work.

The initial local repository had no commits. An empty bootstrap commit anchors main; chore/project-initialization contains the existing frontend foundation, project guidance, approved design records and current planning artifacts. It must be reviewed and integrated before a feature branch is based on that foundation. Do not merge or push without owner authorization. Check remote state before a future fetch/integration/push; local setup alone does not establish that GitHub is synchronized. No develop branch is needed for this learning project.

## Testing
Unit-test graph validation, reference resolution, branches and scheduling; integration-test HTTP, database, authorization, queue and worker boundaries; end-to-end test guest editing and later account flows. Use mocked/local HTTP fixtures for deterministic tests. Proposed Jest or compatible runner and Playwright; select per workspace. Include negative cases, timeouts, retries, cancellation, duplicate delivery, corrupt drafts and reconnects. Record commands, exit codes and untested behavior. Never use production secrets or real notification recipients in tests without permission.

## Security baseline
Use Argon2id or another vetted password hashing implementation; secure HttpOnly cookies, appropriate SameSite/Secure attributes, session rotation/revocation, CSRF defense where needed, rate limiting and generic login/reset errors. Use vetted OAuth libraries and validate state, PKCE, issuer/audience as applicable. Enforce resource ownership on every protected operation. Parameterize SQL. Encrypt credentials with authenticated encryption and externally managed keys; plan rotation. Never log passwords, tokens or raw secret-bearing headers. Treat browser storage as accessible to scripts; do not persist secrets there by default.

Proxy and worker outbound HTTP require scheme restrictions, DNS/IP validation, private/link-local/metadata blocking, redirect revalidation, egress controls, request/response size and time limits. Restrict abuse and tenant quotas. No arbitrary untrusted JS execution until sandbox design reviewed. Avoid public deployment until relevant security gates pass.

## Reliability
Define structured errors, run IDs, attempt IDs, bounded retries with jitter, retryable vs permanent errors and explicit cancellation semantics. Persist durable state; design idempotency and reconciliation for duplicate jobs and DB/queue gaps. Use structured redacted logs and correlation IDs. Backups require restore verification.

## Change protocol
For UI work, follow ../DESIGN.md and DESIGN-WORKFLOW.md. The normal policy requires owner-approved references and rendered Playwright evidence for significant UI. The owner has a standing Playwright deferral/no-new-dependency scope for the current layout increment; record installed-Chrome checks accurately rather than claiming Playwright results. Token changes, material deviations and regression-baseline updates require review. r3 is the approved desktop reference; actual application screenshots still need owner review before baseline adoption. These are repository instructions, not a mechanical CI gate.

Plan → owner approval → small implementation → tests → explanation → docs update. Record new decisions with alternatives and consequences. Report blockers and assumptions explicitly. No destructive operations, deployment or push without approval. Keep secrets in ignored environment files; provide placeholder-only example config when needed.
