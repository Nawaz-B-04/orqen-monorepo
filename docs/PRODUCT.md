# Product requirements

## Vision
Replace disposable API chaining scripts and heavyweight automation setup with an approachable visual editor for developers. A user can open the browser, create a workflow, run it, inspect each step and iterate without an account. Later the same product supports durable server-side automation.

## Example journeys
- Login API → extract token → fetch profile and orders → inspect JSON and latency.
- Fetch price → compare threshold → send notification (scheduled server execution later).
- Chain AI API calls → transform output → send webhook.

## Browser MVP
- Infinite canvas, drag/drop, connect/delete nodes, configuration inspector and validation feedback.
- Manual trigger, HTTP request, conditional, JSON transformation and delay nodes; introduce them incrementally.
- Graph validation: reject invalid connections and cycles; require a valid trigger and resolvable dependencies. Explicit loop semantics are deferred, not arbitrary cycles.
- Dynamic references such as `{{login.output.token}}`; stable node identity and clear missing-reference errors. Exact syntax is proposed.
- Execute CORS-permitted HTTP calls, show running/success/error/skipped states, duration, input/output and errors. Cancel where supported; cancellation cannot undo external side effects.
- Guest local autosave, restore and import/export workflow JSON; later runnable templates and JS/TS code export for supported nodes.
- No mandatory login, cloud account, billing, scheduler or public proxy for MVP.

## Later capabilities
Restricted server HTTP proxy; own accounts and Google/Microsoft OAuth integration; cloud save/sync and sharing; encrypted credentials; server execution and history; scheduled/webhook triggers; notifications; retries and live updates. Collaboration, WebSocket/DB/code nodes and explicit loops are exploratory, not committed MVP scope.

## Acceptance journeys
A guest creates a manual trigger → HTTP → transform chain, reloads and restores it, runs against a safe test endpoint, inspects outputs and sees useful errors. Invalid graphs cannot run. Secrets are excluded from exports by default. Conditional paths skip unselected branches. Code export must disclose unsupported nodes rather than silently change semantics.

## Open questions
Target users beyond developers, mobile editing, template catalog, sharing permissions, exact node schemas, credential UX, quotas and retention, pricing and hosting budget are not finalized. No competitor or market validation has been performed.
