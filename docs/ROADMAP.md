# Incremental roadmap

Each phase requires a plan, approval, implementation, verification, explanation and progress update. Experiments may be discarded. Security and tests start early, not only in phase 12.

| Phase | Problem and implementation | Learning | Exit evidence |
|---|---|---|---|
| 0 | Establish project context and review scope | Architecture decisions, agent collaboration | Owner reviews context; Codex summarizes and proposes phase 1 |
| 1 | Visual editor with nodes, edges, inspector | React, TS, React Flow, Zustand, rendering | Create/edit/connect/delete nodes; component tests |
| 2 | Refresh loses drafts; compare localStorage and IndexedDB/Dexie | Serialization, async storage, debounce, migrations | Reload restores draft; corrupt data handled |
| 3 | Visual graph needs execution | DAGs, DFS/topological order, promises, references, branching | Deterministic mock runs; cycles and errors tested; direct HTTP demo |
| 4 | Browser CORS limits requests; Node HTTP → Express → NestJS | HTTP, middleware, validation, DI, SSRF, rate limits | Restricted proxy tests incl. denied targets; no public unauthenticated relay |
| 5 | Cloud persistence; PostgreSQL driver/raw SQL → Prisma | SQL, joins, indexes, transactions, migrations, pooling | Local CRUD and migration tests; no public unprotected data endpoints |
| 6 | Users need private data; own auth and authorization | Hashing, cookies/sessions, JWT comparison, OAuth, CSRF, RBAC | Registration/login/logout, ownership tests, expiry/revocation; recovery flows before public launch |
| 7 | Browser closes; shared engine runs on server | Runtime adapters, versioning, cancellation, resource limits | Same supported graph runs in browser and server; server survives browser disconnect |
| 8 | Long/concurrent jobs; in-memory queue → Redis/BullMQ workers | Producers, consumers, retries, concurrency, idempotency, outbox, dead letters | Crash/retry tests; duplicate side effects analyzed; durable run recovery |
| 9 | UI lacks live state; polling → SSE; WebSocket experiment if needed | Streaming, reconnect, replay, pub/sub, bidirectional transport | Live status and reconnect reconciliation; compare request counts |
| 10 | Durable automation features | Scheduling, webhook verification, secrets, quotas, failure handling | Scheduled and webhook runs, credential redaction, history, bounded retries |
| 11 | Reproducible deployment | Docker, networking, volumes, Linux, Nginx, TLS, CI/CD | Local multi-service boot; approved staging deployment and rollback plan |
| 12 | Production reliability | Metrics, logs, traces, load testing, backups, graceful shutdown | Failure drills, restore test, baseline measurements and documented limits |

## First proposed increment
Agree on repository tooling and a minimal editor page with manual trigger and HTTP node visuals, edges and a basic inspector. No API calls, persistence, auth, database or queue yet. Codex should propose file structure, dependencies, tests and learning exercise before implementation. Exact UI and tooling versions await approval.

## Cross-phase items
Templates, import/export, JS/TS export and sharing should be scoped after core engine contracts stabilize; JSON export may start earlier. Kafka, RabbitMQ, SQS and Temporal can be compared during queue learning; do not deploy all of them. Kubernetes and microservices are deferred unless a demonstrated requirement warrants them. No calendar deadlines are committed.
