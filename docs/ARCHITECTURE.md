# Architecture — proposed target, not current implementation

## Current frontend foundation
The workspace contains apps/web using Next.js App Router, React and strict TypeScript, without src. app/page.tsx renders EditorContainer -> EditorWorkspace; these remain server components. NodeLibrary owns the owner's title-only search state. A feature-local WorkflowEditor client boundary owns the four current sample nodes and one selected instance ID. It preserves the owner's typed OnNodesChange functional changes.applyTo updater and derives the selected node by ID for NodeInspector. WorkflowCanvas receives nodes/callbacks and keeps three fixed edges; React Flow 13.1.0 manages viewport navigation and edge attachment. A tiny local context shares selected identity with nested custom node views, while a children slot preserves the server-rendered output placeholder and compact DOM order. Nodes receive accessible inspection-button labels once during initialization; canvas-scoped Enter/Space/Escape handlers supply selection with built-in keyboard movement disabled. Selection and focus have distinct visuals. Refresh resets positions and selection. Node appearance/icons/tokens are ours; these view models are not engine contracts. Inspector metadata is read-only, output is still a placeholder. No topology editing, persistence, execution, application global store, request layer or panel switching exists.

Feature-local endpoints, interfaces, schemas, services, queries, hooks, containers and components are introduced when needed. Generic primitives belong in components/ui; genuinely shared composites in components/common. Do not create unused directories or pass-through layers. Shared UI must not import feature APIs. Future cross-feature dependencies go through explicit public contracts without cycles. The workflow engine belongs in packages/workflow-engine, independent of React. Our backend HTTP client and external workflow request adapters have separate credential boundaries.

## Evolution
Browser-only → restricted API → database/accounts → durable workers → live events → production operations. Start as a modular monolith plus worker processes, not microservices.

```text
Browser (Next.js / React Flow / Zustand / IndexedDB)
  | REST + SSE (later)
  v
NestJS API (Node.js, Express adapter)
  | SQL/Prisma          | enqueue
  v                     v
PostgreSQL          Redis / BullMQ
  ^                     |
  | durable results     v
  +---------------- Worker processes → external APIs
                         | execution events → API → browser
```

Browser execution calls permitted APIs directly; the restricted proxy is optional and never an open relay. Server-side runs continue after browser closure. Workers and API share engine contracts, not browser-specific code.

## Proposed repository layout
`apps/web`, `apps/api`, `apps/worker`, `packages/workflow-engine`, `packages/database`, `packages/shared-types`, `packages/validation`, `infrastructure`, `docs`. Introduce folders only when needed. pnpm workspaces proposed; Turborepo optional later.

## Responsibilities
Next.js/React renders UI; React Flow handles graph interactions; Zustand holds editor state; TanStack Query handles remote state; IndexedDB/Dexie persists guest drafts. Node runs backend JS; NestJS organizes HTTP/business modules; PostgreSQL stores durable records; Prisma provides typed DB access after SQL fundamentals. Redis supports ephemeral coordination and BullMQ queues; workers execute jobs. SSE pushes run updates; WebSockets are optional for bidirectional collaboration. Docker packages services; Nginx can terminate/proxy traffic; CI verifies changes.

## Engine design
Keep engine independent of React Flow. Define versioned graph schema, node registry, executor interface, runtime context and environment adapters (HTTP, clock, credentials, event sink). Validate graph and references before execution. Topologically schedule ready nodes; resolve references only to available upstream results. Branches select paths; joins need explicit semantics before parallel execution. Start sequential, then add bounded concurrency. Record per-node state, duration, input/output (redacted) and structured errors. Handle timeout, cancellation and unsupported nodes. No arbitrary eval for transformations.

## Data model candidates
Users, sessions, workflows, workflow versions (JSONB graph), credentials (encrypted), executions (immutable workflow version reference), node attempts, webhook triggers, schedules and outbox/events. Ownership, indexes, foreign keys, transactions and retention require design before migration. Local drafts are distinct from cloud versions; conflict resolution is open.

## Durable execution flow
POST execution → authorize/validate → persist run and enqueue reliably → return run ID (202) → worker claims job → execute/checkpoint → persist results → emit event → client updates. PostgreSQL is durable source of truth; Redis events alone are not history. Address DB/queue dual-write with transactional outbox or reconciliation. Queue delivery can repeat; use stable job/attempt identifiers, idempotency keys where external APIs support them, bounded retries/backoff and failed-job handling. A crash after sending email but before recording success can duplicate email; exactly-once external side effects cannot be promised. Reconnect clients using durable state and event cursor/replay or snapshot reconciliation.

## Security boundaries
Guest local data stays local unless user explicitly sends it. Server credentials never enter browser exports. Server proxy validates destinations and all redirects, blocks private/metadata networks and enforces egress controls. Auth uses trusted hashing and secure session/token libraries; OAuth uses state/PKCE and provider validation. Workers enforce tenant isolation and limits. Untrusted code execution is deferred pending isolation design.

## Deployment direction
Local Docker Compose for PostgreSQL/Redis when introduced; later API, web and worker containers, HTTPS reverse proxy, CI, backups, logs, metrics and tracing. Hosting and capacity are unselected; no cost or performance claims verified.
