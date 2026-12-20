# Architecture decision log

Accepted means explicitly supported by the owner or established product goal; proposed means review before implementation. Dates and tooling versions are not inferred.

| ID | Status | Decision | Rationale / consequence |
|---|---|---|---|
| 001 | Accepted | Learning and product quality are equal goals | Slower delivery is acceptable; explain each layer |
| 002 | Accepted | Browser-first guest editor | Low friction; local persistence and CORS limitations |
| 003 | Accepted | Own application authentication and authorization; no Supabase Auth | Learn identity/session/security; greater responsibility; vetted primitives required |
| 004 | Accepted | Own workflow engine and learn queues/workers | Core engineering objective; no managed execution substitute without approval |
| 005 | Proposed | Next.js/React/TypeScript, React Flow, Zustand | Familiar frontend and shared types; evaluate editor constraints |
| 006 | Proposed | Node → Express learning → NestJS API | Learn fundamentals then structured modules; avoid maintaining redundant servers |
| 007 | Proposed | PostgreSQL + raw SQL then Prisma | Relational integrity and JSONB; learn SQL before abstraction |
| 008 | Proposed | IndexedDB/Dexie for guest drafts | Async structured storage; migration and quota handling |
| 009 | Proposed | Redis/BullMQ after in-memory queue experiment | Durable coordination with configuration; duplicate delivery and operational burden |
| 010 | Proposed | Polling then SSE, WebSockets if justified | One-way execution events fit SSE; reconnect handling needed |
| 011 | Proposed | Monorepo, shared engine, separate worker process | Reuse logic; workspace complexity introduced gradually |
| 012 | Proposed | Docker Compose, Nginx, CI and observability later | Reproducibility and operations learning; hosting unselected |
| 013 | Proposed | Named node references and versioned DAG schema | Stable references; explicit branching/join semantics required |
| 014 | Accepted | Use OpenSpec for spec-driven development | Owner requested OpenSpec and opinionated specs; changes require explicit behavior, scenarios, design trade-offs and verifiable tasks. Project-local tooling initialized in the foundation increment. |
| 015 | Accepted | Initialize Next.js/React/strict TypeScript frontend in apps/web, without src | Owner requested initialization after agreeing to feature-based organization; graph libraries and state tooling in 005 remain proposed. |
| 016 | Accepted | Feature-local layers and shared generic UI | Pages compose containers; feature hooks/services/query layers are added when needed. Shared UI has no domain/API dependencies. |
| 017 | Accepted | Pinned pnpm workspace and ESLint for the foundation | Implements authorized initialization with a reproducible lockfile; no Turborepo or formatter dependency yet. |
| 018 | Accepted | Significant UI requires owner-approved local design references and rendered comparison evidence | Owner explicitly requested a persistent design-first workflow, portable agent context and visual consistency; no existing visual identity is approved by this policy. |
| 019 | Proposed | Use direct Stitch remote MCP with Codex, optional reviewed design skills and Playwright | Research and setup plan in DESIGN-WORKFLOW.md; credentials, connection, installations, generation, visual decisions and automated gates remain unapproved/unverified. |
| 020 | Accepted | Configure direct Stitch MCP in Codex user settings with an environment-backed key | Owner explicitly authorized setup on 2026-12-20. Config readback passed; account project access returned 401. No SDK/skills/Playwright install, generation or visual approval is included; those portions of 019 remain proposed. |
| 021 | Proposed | Editor visual identity: Precision Light, Night Console or Warm Workshop | Owner authorized three draft explorations and shortlisting; references and review findings in design/references/editor-exploration/r1/REVIEW.md. No palette, font, token set or design is approved. |
| 022 | Proposed | Precision Workspace dark reference with IBM Plex Sans/Mono and 13px UI | Owner supplied the exact design brief after shortlisting A/light and B/dark. New reference in design/references/precision-workspace/r1; generated screenshot approval and application implementation remain pending. The earlier assistant Geist suggestion is not the current requested direction. |
| 023 | Proposed | Refined Precision Workspace surfaces, 224px nodes and grouped inspector/execution dock | Owner requested refinement; current draft is design/references/precision-workspace/r2 with exact-size 1440×900 local capture. Supersedes r1 as the current draft only; approval, canonical tokens and implementation remain pending. |
| 024 | Proposed | Surgical Precision Workspace r3 consistency refinements | Owner requested flat library rows, category icons, semantic colors, exact grid, request/header fixes and a small brand mark. r3 preserves layout; rendered bounds and remote sync verified. Logo/reference approval and application implementation remain pending. |
| 025 | Accepted | Guided pair programming with concept explanations, owner coding and meaningful checkpoints | Owner explicitly requested persistent learning instructions on 2026-12-20. AGENTS.md, OpenSpec guidance and LEARNING.md define the workflow; full demonstrations/delegation remain available when requested. Complements 001 without approving new implementation scope. |
| 026 | Accepted | Precision Workspace r3 desktop design reference | Owner explicitly said “yes r3 is good” on 2026-12-20. Local r3/approval.md records exact assets, hashes and limited scope. Supersedes 024's pending reference status; implementation, dependencies, compact-window adaptations and regression baselines require their respective reviews. |
| 027 | Proposed | Guided editor workspace shell | OpenSpec change build-editor-workspace-shell proposes semantic CSS tokens, local fonts, small reusable controls, Grid regions, synthetic previews, local panel state and Playwright verification. No graph editing, backend, authentication, persistence or execution; no dependency or application change is authorized by this proposal alone. |
| 028 | Accepted | Branch per feature from main | Owner requested initialization on a new branch and separate branches for each feature. With no existing local commits, an empty bootstrap anchors main and chore/project-initialization records existing work. Use feat/, fix/ and chore/ branches; review/integrate initialization before starting a feature from main. No push or merge is authorized by this setup. |

## Design workflow context
On 2026-12-20 the owner requested Stitch API/MCP/Codex research and lasting approval requirements. Added AGENTS/OpenSpec rules, DESIGN.md entry point and a reference-record convention. Stitch explores designs; approved repository artifacts govern implementation; actual app screenshots are compared before reviewed regression baselines are adopted. Alternatives include manual Stitch/browser exports and optional SDK/CLI automation. Direct MCP minimizes initial dependencies; cloud access, Beta/version drift and credential management remain trade-offs. No existing decision is superseded, no styling is approved, and no live connection or Playwright installation is included.

## Foundation tooling context
On 2026-12-20 the owner authorized frontend initialization following discussion of Next.js, no src and feature-local layers. The increment selects pnpm 12.30.1, Next.js 16.5.3, React 19.3.1, TypeScript 5.9.3, ESLint 9.39.2 and OpenSpec 2.4.1. TypeScript 5.9 satisfies the selected Next lint configuration's declared range (<6.1); the latest TypeScript major does not. A single root app and generated starter were considered; a small apps/web scaffold preserves the planned monorepo and makes configuration explainable. Plain CSS/system fonts avoid additional styling dependencies and font downloads. Consequence: styling utilities, component primitives, React Flow and Zustand still require later selection. Decisions 015–017 do not approve future phases or supersede 005/011 in full.

## Decision 014 context
The owner requested spec-driven development using OpenSpec on 2026-12-20. Compared with chat-only planning or continuing only with broad Markdown plans, per-change artifacts make behavior and verification reviewable. Project rules in AGENTS.md add learning objectives, small increments and the existing owner approval boundary. This adds documentation upkeep; keep scope narrow and reconcile specs with verified implementation. No existing decision is superseded and no application stack proposal is approved by this decision.

For new decisions record context, alternatives, choice, status, consequences, approval and superseded IDs. Do not silently promote proposed decisions to accepted.
