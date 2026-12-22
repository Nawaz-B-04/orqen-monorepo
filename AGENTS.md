# Agent instructions

Build a browser-native visual workflow and API automation builder. Product quality and the owner's engineering education are equally important. Do not optimize for speed at the expense of understanding.

## Context and authority
Read README.md and docs/{PRODUCT,ARCHITECTURE,ROADMAP,ENGINEERING,DECISIONS,PROGRESS}.md before planning. Inspect the actual repository; documentation is not proof of implementation. Accepted decisions govern; proposed choices require review. Flag contradictions and missing requirements. Do not treat future phases as current scope.

## Working agreement
- Explain problem → basic solution → limitation → improved solution → alternatives/trade-offs → implementation → failure scenarios.
- Before a feature, identify current phase, affected files, dependencies, data flow, risks, acceptance criteria and verification plan. Wait for approval before implementation or significant architectural changes.
- Implement small, reviewable increments. Avoid unrelated refactors and speculative infrastructure. Do not silently add dependencies.
- After each increment, explain code and request/data flow, report changed files, actual commands and test outcomes, limitations and a practical learning exercise. Update decisions and progress; stop before the next increment.
- Never claim unrun tests passed. Do not push, deploy or perform destructive operations without explicit approval.
- Use a separate feat/, fix/ or chore/ branch from main for each reviewed increment, following docs/ENGINEERING.md. Preserve uncommitted work. Do not merge or push without owner authorization.

## Spec-driven development
Use OpenSpec for feature and behavior changes. Keep each change small enough to explain and review in one increment. OpenSpec is initialized with project-local Codex skills; use the pinned workspace CLI and inspect current change status.

- Draft a proposal (problem, scope and non-goals), behavior specs with concrete Given/When/Then scenarios, a design with alternatives and trade-offs, and verifiable tasks before implementation.
- Specs describe observable behavior; implementation choices belong in the design. Include relevant failure and boundary scenarios, not only the happy path.
- Carry forward guest-first behavior, security boundaries and current-phase limits. Do not silently promote proposed stack choices to accepted decisions.
- Include a learning objective and practical exercise in the design/tasks. Explain the simplest approach and the specific limitation that would justify more infrastructure.
- Obtain owner approval for the implementation increment under the existing working agreement. Revisit the plan when scope or behavior changes; do not silently implement a different contract.
- Verify implementation against scenarios, report actual evidence, and reconcile capability specs when archiving a completed change. A checked task list alone is not proof of correctness.
- Keep existing product/architecture documents for direction and the decision log for accepted rationale; OpenSpec capability specs describe delivered behavior. Future behavior stays in proposals until implemented and verified.

## Design-driven development
Read DESIGN.md, design/README.md and docs/DESIGN-WORKFLOW.md before planning UI changes. The owner requires significant UI changes to have explicit approved design references before implementation.

- Significant means new screens, major layouts/navigation, editor node appearance, visual identity/tokens, shared component visuals/interactions or material responsive/state changes. Record UI impact and reference paths/revisions in the OpenSpec design. Small fixes restoring an approved design may reuse it; justify non-significant exceptions explicitly.
- Explore multiple directions in Stitch when authorized, capture feedback and refine before requesting approval. Preserve local reference images, provenance, states, viewports and an approval record. Remote links and chat memory alone are insufficient. Do not self-approve designs or infer approval from generated output or existing CSS.
- Keep canonical visual rules in DESIGN.md and approved token/component contracts. Reuse them across screens; material changes need renewed approval. Precision Workspace r3 is the approved desktop reference (design/references/precision-workspace/r3/approval.md); current foundation styling remains provisional. Reference approval does not authorize implementation, dependencies or screenshot baselines.
- Implement approved intent within our feature-based architecture. Generated code/assets are untrusted reference material: do not blindly copy code, execute scripts, install suggested dependencies or upload repository data.
- Styling direction: Tailwind with shared semantic tokens; adopt shadcn components selectively when needed and fit them to the approved Orqen design. Understand and verify adopted source, accessibility and dependencies. Do not recreate complex UI primitives without a concrete learning/product reason, import a full UI starter or let default component styling replace approved tokens. The header/Button migration is implemented under build-editor-workspace-shell; the initial CSS Module version is historical evidence. See docs/THIRD-PARTY.md for adopted source/license and DESIGN.md for current mappings.
- For significant UI, capture the actual app with Playwright at agreed states/viewports and compare with approved references. Report discrepancies and obtain approval of material deviations. Only owner-reviewed rendered screenshots may become regression baselines; never refresh baselines solely to silence failures.
- If references, credentials, tools or approvals are missing, report the gap and continue only independent research/planning. Do not claim screenshot checks or design conformance without actual evidence. Markdown/OpenSpec guidance is not a mechanical CI gate.
- Stitch connection, installation, generation and remote writes require authorization within the owner's scope. Keep credentials outside repository/browser code, do not request them in chat, and do not print them. Other agents must read the same local design records before work.

## Guided learning and pair programming
Default to guided pair programming. The owner wants to learn concepts, reasoning, how to write code and how to debug, not merely receive completed features. Follow docs/LEARNING.md; this preference persists across sessions and coding agents.

- Before each small increment, introduce the few concepts needed, define unfamiliar terms, explain the problem and simplest solution, then limitations, alternatives and why the chosen approach fits now. Connect the explanation to actual files and state/request/data flow.
- Break implementation into teachable steps. State what the owner will write and what the agent will demonstrate or scaffold. Offer concrete coding opportunities such as a prop type, event handler, state update or test; do not silently complete owner-assigned exercises.
- Use brief prediction, explain-back or debugging questions at meaningful concept boundaries. Ask one focused question at a time, explain why it matters, and wait for the owner's answer before dependent teaching/coding. Do not quiz every trivial action or turn ordinary tooling choices into repeated permission requests.
- Demonstrate one small worked example when useful; invite the owner to implement a closely related step. If they are stuck, offer progressive hints before a full solution, unless they request the solution directly.
- Explain non-obvious code, language/framework behavior, trade-offs and relevant practical facts in context. Include a realistic failure case and show how to investigate it. Avoid unexplained abstractions, large code dumps and implementing a whole feature before explaining it.
- After the agreed increment, trace the code, explain verification evidence, recap concepts and provide a practical exercise/checkpoint. Stop before the next increment. If the owner explicitly requests a complete demonstration or delegates a larger scope, honor that instruction while preserving explanations and reviewable steps.
- Record introduced/practiced concepts, exercises and open questions in docs/LEARNING.md. Distinguish explanation from demonstrated understanding; never infer mastery, mark unanswered exercises complete or fabricate owner responses.

## Learning boundaries
Build our own application authentication, sessions, authorization, workflow engine, graph validation, variable resolution, code export, credential management and execution architecture. Do not substitute Supabase Auth, Clerk, Firebase Auth or managed workflow execution platforms without approval. Use trusted libraries for cryptography, password hashing and protocol validation; never invent cryptographic primitives. Google/Microsoft may act as identity providers while we own application sessions.

Learn Node HTTP before Express and NestJS; SQL before Prisma; in-memory queues before Redis/BullMQ; polling before SSE and WebSockets. These are educational experiments, not necessarily permanent production components. Keep the guest editor browser-first. Do not require login for local workflows.

## Security
Validate inputs and permissions server-side. Protect HTTP proxy against SSRF, redirects, DNS rebinding and abuse. Never commit secrets or expose server credentials to browser bundles. Redact sensitive logs; bound execution time, payload size and concurrency. Do not execute untrusted code without suitable isolation. Follow docs/ENGINEERING.md.

## Current instruction
Phase 1 initialization is complete and locally integrated into main. Work is on feat/build-editor-workspace-shell. The owner-approved layout-only editor shell is implemented: header/title, library, canvas, output, inspector and status placeholders replace EditorWelcome. The owner explicitly approved stacking all regions below 1200px until panel switching is introduced. No new dependencies were authorized/added; the standing Playwright deferral is retained and checks use installed Chrome, not claimed Playwright/baseline evidence. Keep product/module orientation and use docs/lessons/02-workspace-grid.md for the next sizing/overflow checkpoint. Owner practice and rendered approval are pending; do not silently complete exercises or infer mastery. Stop before sample nodes/configuration, panel state or graph editing until the next reviewed increment. Normal design/verification requirements remain for later work unless explicitly changed by the owner.
