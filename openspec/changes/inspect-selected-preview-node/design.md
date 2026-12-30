# Design

## Context

See proposal.md for motivation and authorized planning scope. Phase 1 node dragging is implemented on owner-created feature/canvas-ui with uncommitted work. WorkflowCanvas owns useState(PREVIEW_NODES) and the owner's functional changes.applyTo updater, typed OnNodesChange<PreviewNode>. Edges are fixed. Selection/focus/connect/delete are disabled. WorkflowPreviewNode renders our node visuals. EditorWorkspace is a server component arranging the canvas and inspector placeholder as sibling Grid items; NodeLibrary has independent owner-written title-only search state.

No canonical specs are archived yet. The active build-editor-workspace-shell change contains broader future preview/panel tasks; this proposal does not mark them delivered. Its historical read-only graph wording must be reconciled for this explicit selection exception before implementation. DESIGN.md still describes older search/canvas behavior, and decisions 034/035 contain historical pending/disabled statements; current code and latest PROGRESS/LEARNING entries establish actual behavior. Update affected current-state documentation when implementing without rewriting historical evidence or expanding search scope.

## Goals / Non-Goals

**Goals:** A single shared owner of current nodes and selected identity; a small client boundary for canvas and inspector; unchanged fixed-edge and local-only constraints; accessible selection with separately visible focus.

**Non-Goals:** Domain/engine schemas, global state libraries, configuration forms, API layers, connection validation, node creation and a responsive navigation redesign. No dependency or installation is proposed.

## Decisions

### 1. A client island owns nodes and selected identity

Simplest approach: add selectedNodeId state inside WorkflowCanvas. Limitation: the sibling inspector cannot read it. Add a feature-local WorkflowEditor client component that owns the existing nodes state/updater and selectedNodeId: string | null. Move the owner's updater without rewriting its logic, then pass nodes/onNodesChange and explicit selection callbacks to WorkflowCanvas. WorkflowEditor renders canvas and inspector as Grid siblings through a Fragment, with the existing server-rendered output placeholder passed between them as a children slot. A Fragment adds no DOM wrapper, preserving desktop Grid coordinates and compact DOM order (library, canvas, output, inspector). The output gains no state or logic.

Derive selectedNode using nodes.find by ID, with undefined rendering the empty state. Never store a copied selected node object or inspector fields. Refresh reconstructs fixtures and null selection. Four-node lookup cost is trivial. No effect is needed to synchronize copies. A global store adds infrastructure; making the entire workspace a client boundary is possible but widens ownership beyond the two interacting regions; emitting node objects to parent state risks stale duplicated data. Revisit a store only when several independent editor regions need coordinated graph actions.

Data flow: page -> EditorContainer -> server EditorWorkspace -> client WorkflowEditor -> WorkflowCanvas and NodeInspector. Node activation -> typed ID callback -> selected ID update -> derived current node -> inspector props and selected border. Drag -> unchanged functional updater -> current nodes -> updated canvas and derived inspector. NodeLibrary search remains independent.

### 2. Explicit single selection, separate from library-managed selection

Keep React Flow's elementsSelectable=false and built-in multi/box selection disabled; application selectedNodeId owns the one selection. Node click reports its ID, empty pane click clears, and drag start selects the dragged node. A node's custom view receives selection styling through the existing nodeTypes registration using a small feature-local selection context inside the canvas; context carries only selectedNodeId, avoiding edits to node.data or an extra mapped nodes array on every drag. Keep nodeTypes stable. This context is a local React mechanism, not a new state store or engine contract.

Enable node focusability while disabling the library's keyboard movement (disableKeyboardA11y=true); implement Enter/Space selection and Escape clearing on the canvas wrapper using focused node identity, never DOM positional indices. Stop Space's scrolling only for node activation, and don't capture unrelated search/inspector keys. Source inspection on 2026-12-29 confirmed the installed NodeWrapper uses data-id, tabIndex=0 for focusable nodes, node.ariaLabel, a group role by default, and returns early from built-in key/focus handlers when disableKeyboardA11y is true. Supply an appropriate accessible name/activation role and instructions deliberately, since the library's aria-describedby is also removed by that flag. Actual keyboard behavior remains to be tested in the app. Edges stay unfocusable/unselectable; deletion and connections remain disabled. Native React Flow selection is an alternative, but then controlled selection changes, multi-selection modifiers and keyboard movement require a broader contract. Avoid mixing two selection owners.

### 3. Inspector renders metadata, not editable controls

NodeInspector accepts the derived node or undefined. Use a labeled region, title/type header, and a read-only Summary section with complete text and an honest sample/not-run label. Use semantic text rather than disabled form fields: these values are not yet a configuration form. Empty copy is proposed as “Select a node to inspect its details.” Keep the inspector visible in both states. No more-actions/close buttons, request fields or fabricated sample output. Preserve desktop column and compact stacking; bound overflow inside the region.

### 4. Visual approval coverage

UI impact: significant. Exact approved desktop reference: design/references/precision-workspace/r3/desktop-1440x900.png (1440x900, SHA-256 792044014dab7f521d1c8fb14cb0821a7b522e3dc6f4cf38aa8da4fd5e1b9bf0), with approval.md, REVIEW.md and stitch-reference.html in the same directory. The PNG was visually inspected during this planning turn. r3 shows a mint border around Fetch profile and a 320px inspector with title/type, General and Request sections. It covers selected-border styling, panel surface, header hierarchy and spacing, but not the proposed metadata-only body, empty state or keyboard focus/selection distinction.

Reuse DESIGN.md, design/tokens.json, apps/web/styles/tokens.css and globals.css semantic mappings: existing mint accent, panel/node surfaces, line/text tokens, IBM Plex typography and 224px node width. Retain the approved compact stacking exception from decision 032; do not introduce the shell proposal's later toggles.

The initially missing empty/read-only/focus references were prepared and explicitly owner-approved before application edits. See design/references/node-inspection/r1/approval.md for exact evidence, scope and hashes. They reuse r3 header/border with a reduced Summary body, empty guidance and the existing focus outline. No fresh visual direction or remote design work was needed. Actual app captures cover 1440x900 empty/selected/focused and 1024x768/390x844 empty/selected containment. Older r3/verification/node-dragging-2026-12-29 captures remain prior evidence, not selection checks or approved baselines.

Approved addendum: design/references/node-inspection/r1/states-1440x900.png, with inert states.html, manifest.json, REVIEW.md and approval.md beside it. The 1440x900 board shows empty, selected, keyboard-focus-only and combined selection/focus. It uses 320px inspector and 224px node specimens, existing token values/fonts and neutral versus mint borders with the existing 2px/2px focus ring. Original image/source draft labels are preserved to retain exact reviewed bytes; approval.md governs current status. The parent r3 hash is unchanged. Actual app verification lives in r1/verification/2026-12-29 and is not an approved baseline. Owner rendered review remains pending after implementation, as requested.

## Learning path

This was the proposed guided path. The owner subsequently delegated the complete bounded increment before further rendered review, so lookup/clear-callback code and the keyboard/context work were delivered as demonstrations. No checkpoint answer or owner exercise completion is claimed; the optional identity exercise remains available in lesson 05.

Prerequisites: owner has practiced node state and drag callbacks; generic typing was delegated. No mastery is inferred. Explain a client boundary (where browser React state begins), lifting state (moving ownership to a common parent), derived data (calculating from existing state), and local context (sharing a value with nested custom nodes without rewriting fixture data).

Worked example to explain: selectedNodeId = 'fetch-profile' identifies an instance, while kind = 'http-request' identifies a reusable node category. Looking up the instance supplies its current data. A second HTTP node would share the kind but need a different ID. Storing a copied node could leave the inspector showing outdated values after future edits.

Agent explains the prop/callback contract and scaffolds only the agreed boundary. Owner practice: write the selected-node ID lookup with an empty fallback, then a closely related clear-selection callback after a small demonstrated ID update. Do not silently implement owner-assigned lines. Focused checkpoint before dependent coding: “Why store the selected ID instead of another node object?” Wait for the response; offer hints. Context and keyboard handling are agent demonstrations after the lookup step is reviewed. Stop after this increment and record attempted/delegated/pending work in LEARNING.md.

## Risks / Trade-offs

- [Grid children become nested in a wrapper] -> Render a Fragment; inspect desktop column/row placement and compact order.
- [Two selection owners disagree] -> Keep library selection disabled, use only selectedNodeId, test switch/repeat/clear and drag-start selection.
- [Keyboard selection moves nodes or scrolls the page] -> Disable built-in movement, scope activation keys, test Enter/Space/Escape and Tab with actual keyboard input.
- [Selection and focus look identical] -> Separate approved border and focus outline; record reference approval and capture both together.
- [Stale or unknown ID] -> Derive from current nodes and fall back to guidance. Reproduce with temporary fixture/harness input; no deletion feature needed.
- [Long technical content overflows] -> min-width:0, wrapping/local overflow; test a synthetic long summary without persisting it in production fixtures.
- [Broad pending shell specs obscure delivery] -> Link this bounded exception in the shell design/tasks and report each covered scenario, leaving unrelated tasks pending.
- [Feature branch diverges from repository convention] -> Owner explicitly authorized continuing on feature/canvas-ui for this increment. Preserve all uncommitted work; do not switch, commit or stash automatically.

## Verification

After implementation run pinned workspace lint, typecheck and build plus OpenSpec strict validation and diff whitespace checks. Use installed-Chrome checks under the existing Playwright deferral; do not install tooling or claim Playwright results. Verify every scenario in specs/node-inspection/spec.md: pointer switch/repeat, empty clear, keyboard activation/focus, invalid ID and long value via temporary harness/fixtures, all four node kinds, drag/edges, zoom/pan/fit/search, Delete/connection disabled, refresh reset, no external application requests/storage additions, and the three viewport sizes. Capture actual states and compare against approved r3 plus the approved state addendum. Inventory comparisons alone do not prove absence of every storage write; inspect introduced code too. No baseline promotion without owner review.

## Migration Plan

The owner's final “yes go ahead, once its complete lets see if i need any changes” approved the exact node-inspection-r1 states, continuation on preserved feature/canvas-ui and completing this increment as a worked demonstration. Owner coding exercises for this scope are delegated, not evidence of practice or understanding. Implement in small reviewable steps without pausing for those delegated exercises; no data migration, deployment or server change. Rollback would restore only this increment's reviewed edits, preserving pre-existing owner work; never discard or automatically reset the worktree. Update current-state docs, accepted rationale and learning/progress evidence after actual implementation, stopping before configuration or node creation.
