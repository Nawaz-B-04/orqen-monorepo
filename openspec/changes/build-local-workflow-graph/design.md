# Design

Current approval/learning status (2026-12-30): owner authorized beginning the presented plan/state set with “got it proceed next step” after the approval request and product/runner explanation. Exact evidence/hashes are in workflow-graph-editing/r1/approval.md. Begin with the owner's typed factory exercise in utils/create-workflow-node.ts; the agent has scaffolded only its imports/signature/throw guard. No Add action is wired and task 2.1 is not complete. Existing draft/planning wording below describes the proposed full milestone; reference approval is now recorded, while final rendered review and implementation evidence remain future work. No owner coding exercise is delegated by this request.

## Context

See proposal.md for the Phase 1 journey and scope. Actual code after owner-requested maintenance: WorkflowEditor calls hooks/use-workflow-editor.ts; NodeLibrary separately calls use-node-library-search.ts. The former owns current sample nodes and selected node ID, while edges still come from PREVIEW_EDGES inside WorkflowCanvas. Node/edge editing is disabled. Library rows are readable list items, not add buttons. NodeInspector accepts a derived node only. Existing layout/selection/focus visuals are approved; no create/delete/error/edge-selection state is yet approved. No runtime dependency or global store is needed.

Installed React Flow 13.1.0 source was inspected: controlled onNodesChange/onEdgesChange, onConnect/onConnectEnd/isValidConnection and screenToFlowPosition are available. Use the installed contracts, not older v12 applyNodeChanges examples. Existing sample metadata and graph are presentation fixtures, not engine schemas.

## Goals / Non-Goals

**Goals:** One local owner for consistent graph edits, pure testable structural rules, named feature hooks, accessible explicit actions and one consolidated milestone review.

**Non-Goals:** See proposal.md. Structural validity is not executable-workflow validation. Multiple trigger instances and disconnected intermediate graphs can be edited; trigger uniqueness/required configuration and branching/run semantics belong to later engine contracts.

## Decisions

### 1. Share graph ownership within the existing client island

Move NodeLibrary into WorkflowEditor's rendered composition so its add callback reaches the same local hook as canvas/inspector. Preserve the current server-rendered output children slot, desktop Grid coordinates and compact DOM order. Wrap the editor's inner controller in a local ReactFlowProvider so useWorkflowEditor can use screenToFlowPosition for creation within the visible canvas. This is existing library context, not an application global store. NodeLibrary's search remains in its own hook.

Use one local graph state object containing nodes, edges and selection (null, a node identity or an edge identity). Coordinated changes use one functional updater. This improves on independent setters: deleting a node can remove incident edges and selection together, avoiding a transient dangling graph. Preserve the owner's changes.applyTo(current.nodes) logic for dragging within that update; do not replace it with obsolete API shapes. No reducer/store is needed until state transitions demonstrably outgrow this hook.

A library definition is a reusable kind; crypto.randomUUID supplies a local instance identity using the browser's established API, not a custom identifier/cryptographic algorithm. A small node factory gives fresh data/position/accessibility metadata per instance. Defaults reuse catalog titles and honest unconfigured previews; do not fabricate configured HTTP settings. Manual triggers have an output and no input; other preview kinds expose generic input/output. The terminal sample condition gains its generic output for graph editing, with actual true/false routing still deferred and no run claim. Preserve sample IDs/positions/metadata otherwise. Use canvas-center flow coordinates plus a bounded stagger for repeated additions; no automatic rearrangement or full layout engine. Read the actual canvas bounds so library/inspector areas are excluded from placement.

### 2. Pure structural checks before every committed connection

Put creation/deletion transforms and connection rules in only the used feature-local utility files. Validate endpoint existence and handle directions/IDs, self/duplicate, one incoming link per generic input, then cycle formation. For proposed source S -> target T, search from T along current outgoing edges; reaching S means rejection. Use an iterative visited-set traversal so malformed/cyclic inputs terminate without recursion overflow. Output fan-out is allowed; multi-input joins/typed compatibility are not introduced. Return a small structured reason instead of throwing for expected invalid attempts.

Use a pure isValidConnection predicate for handle preview, without state updates/announcements during mouse movement. Use final connection/end callbacks to expose one reason after a rejected drop; releasing on blank canvas is cancellation. Recheck against the latest graph inside the functional commit updater, not a stale closure from drag start. Missing/stale endpoints are rejected safely. Do not infer a connection from catalog kind or display title.

### 3. Explicit selection and deletion

Extend application-owned selection to either a node or an edge. Keep React Flow's multi/box/native graph selection disabled so there is one owner; custom node context and edge styling derive from the selection descriptor. Enable named focusable edges and Enter/Space activation with the same canvas-scoped key policy. NodeInspector shows existing node details plus Delete node, or Connection source/target names plus Delete connection. Use existing secondary Button styles and explicit text; no new destructive-color token/dialog primitive. Deletion is an unsaved local edit, not a server side effect. Delete key acts only when its focused canvas element is the selected node/edge; inputs/search/inspector text selection keep native editing keys. Remove a node with all incident edges atomically, clear selection and return focus to a stable focusable canvas/visible control. Empty canvas retains guidance and the library remains usable. Clear selection on empty-pane click/Escape; retain existing node focus/drag behavior.

### 4. Design references, review cadence and files

Significant UI. Approved base: design/references/precision-workspace/r3/desktop-1440x900.png and approval.md; node inspection states: design/references/node-inspection/r1/states-1440x900.png and approval.md. Existing tokens in design/tokens.json/styles/tokens.css, 224px nodes, 192/320px side regions, fonts and compact stacking remain. Draft graph-editing addendum: design/references/workflow-graph-editing/r1/states.html and states-1440x900.png, with manifest/approval/review records. It covers actionable library row/focus, connected instances, neutral/mint selected connection, final invalid-link feedback, deletion action and empty guidance. It is a draft for one approval covering this coherent milestone; generation is not approval. Feature implementation is blocked until the exact addendum and behavior scope are approved. No remote writes or Stitch generation occurred.

Affected files are listed in proposal.md; future pure helpers/tests go in features/editor/utils and feature-local test locations only when introduced. No empty architectural layers. Continue feature-based hooks and the requested formatter/linter contract. Do not automatically switch from feature/canvas-ui or discard uncommitted work; settle branch disposition under the owner's existing preservation instruction when approving this increment.

## Learning path

Prerequisites: practiced React state/props, owner-written changes.applyTo and introduced identity/derived inspection. New terms: graph endpoint (instance plus handle), invariant (a condition maintained after each edit), directed path, cycle and coordinated immutable update. Explain through the actual use-workflow-editor.ts -> library/canvas/inspector flow.

Worked example: two HTTP instances share kind but have different IDs A/B. Adding A-to-B stores those IDs. Deleting B filters B and every edge with source/target B in one update; leaving the edge would violate endpoint existence. Adding C-to-A after A-to-B-to-C would create a return path and is rejected.

Agent demonstrates the creation factory and a small valid/invalid edge case. Owner opportunity: implement the incident-edge filter after seeing a simple node-removal example, then predict why C-to-A cycles. Ask one focused checkpoint before dependent teaching, not approval after every callback. The owner may delegate the milestone; record delegation explicitly and never mark unattempted exercises as practiced. Keep implementation steps teachable, but review the rendered complete add/connect/delete journey once its behavior is in place. No automatic continuation into configuration/storage/execution.

## Risks / Trade-offs

- [Adding kind IDs as instance IDs] -> Factory returns distinct identities; repeat-kind tests.
- [Independent node/edge updates leave stale references] -> Functional single-state transforms and deletion/selection cleanup tests.
- [Stale graph during handle drag] -> Revalidate on commit with current state; stale endpoint test.
- [Cycles cause nontermination] -> Visited-set traversal; test chain, diamond, self and pre-existing malformed cycle.
- [Library moves break compact order] -> Provider/Fragment add no DOM wrapper; verify three viewport captures.
- [Delete affects search text or hides focus] -> Scoped keys, explicit inspector actions, stable focus target and real keyboard tests.
- [Previews imply executable conditions] -> Generic structural ports and honest unconfigured/not-run labels; no branch result/status claims.
- [Review becomes atomic again] -> One approved milestone/reference set, internal coding checks, one consolidated rendered checkpoint.

## Verification and migration

Pure helper tests using installed TypeScript plus Node's built-in test/assert facilities need no new runner package: compile to a temporary test directory and execute meaningful invariant/creation/connection/deletion cases. Include duplicate IDs prevented, two rapid creates, missing/occupied/reversed handles, fan-out, cycles, stale attempts, remove node/edge, deleting final node and unchanged unrelated graph data.

After implementation run pnpm lint, format:check, typecheck, build and spec:validate. Under the standing Playwright deferral, installed-Chrome checks exercise real pointer add/connect/delete, edge/node keyboard selection and explicit deletion, search Delete protection, movement/edge attachment, pan/zoom placement, invalid-drop feedback, empty/rebuild/reset, compact scroll and no external application requests/storage. Capture approved states at 1440x900/1024x768/390x844 and compare with base/addendum; owner reviews the complete journey before any baseline promotion. No tests have run for this future behavior yet.

Before code, reconcile overlapping in-flight fixed-topology/disabled-delete statements and record approved scope/branch. No data migration, deployment or rollback of owner work. Reverting later would target only the reviewed increment's edits; never reset/stash automatically. Canonical specs are reconciled only after actual verification/archive, with unrelated shell tasks left pending.
