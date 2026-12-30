# Design context

Status: Precision Workspace r3 is the owner-approved desktop design reference. Implementation planning and rendered application approval are separate.

The current frontend is a runnable foundation. Its dark/green palette, typography and layout are provisional; do not infer approval from existing CSS or screenshots.

## Working policy

Follow AGENTS.md and docs/DESIGN-WORKFLOW.md. Significant UI changes require an explicit owner-approved local reference set before implementation. Preserve approvals, revisions, states and viewport information according to design/README.md. A design preference is not final implementation approval.

## Approved identity and references

See [r3 approval](design/references/precision-workspace/r3/approval.md) for the exact approved screenshot, source hashes and scope. The approved reference establishes the graphite/mint desktop direction, IBM Plex typography, compact proportions and small Orqen symbol. Runtime token/component contracts are proposed in openspec/changes/build-editor-workspace-shell/design.md; dependency choices, compact-window behavior, light mode and regression baselines are not approved by reference approval alone.

## Draft exploration

The owner authorized three editor directions for shortlisting: Precision Light, Night Console and Warm Workshop. See design/references/editor-exploration/r1/brief.md and its candidate folders. These contain draft screenshots, inert source exports, prompts, proposed systems and provenance. Generation or shortlisting does not approve a design for implementation.

The owner shortlisted A for light mode and B for dark mode, then supplied a new explicit Precision Workspace dark brief: IBM Plex Sans + IBM Plex Mono, 13px default interface, 12px secondary labels, graphite surfaces and #79D9B4 accent. This replaces the assistant's intervening Geist suggestion for this exploration. See design/references/precision-workspace/r1. The requested direction is clear; generated references and implementation still require review. Light-mode adaptation is not part of this new generation.

The previous refinement is design/references/precision-workspace/r2/REVIEW.md: stronger panel separation, #18191B panels, #202224 nodes, #121314 inputs, #303236 borders, 224px nodes, grouped 32px inspector controls and five execution tabs. Its local preview is exactly 1440×900. It remains an unapproved prior reference; r1 and the earlier directions are also preserved.

Current approved reference: design/references/precision-workspace/r3/REVIEW.md supersedes r2. It preserves layout while refining flat library rows, category icon colors, separate success color, local 24px SVG grid, unified request bar, bounded header inputs, connections and a small Orqen symbol. The verified 1440×900 reference is synchronized to Stitch. Approval is recorded locally; application implementation and rendered regression baselines remain pending. Earlier revisions remain preserved.

Approved node-inspection state addendum (2026-12-29): design/references/node-inspection/r1/states-1440x900.png and approval.md. The owner explicitly approved empty/selected/focus-only/combined states and implementation on preserved feature/canvas-ui. Existing 224px nodes use a mint selected border and the existing 2px mint outline/2px offset for keyboard focus. The 320px desktop inspector has title/type header, read-only Summary and honest sample/not-run labeling; its empty guidance is “Select a node to inspect its details.” Existing compact stacking remains. The original board/source retain their draft labels to preserve the exact reviewed hashes; approval.md governs current status. Actual app captures under r1/verification/2026-12-29 are verification evidence awaiting owner rendered review, not approved baselines.

## Design-system implementation
Current search status (2026-12-29): the owner implemented local title-only search, verified alongside node dragging. Preserve that scope; earlier removed agent search and broader title/description/category matching are historical. See the latest progress/learning notes rather than treating old captures as current implementation evidence.


Styling implementation: Tailwind 4.3.5 with @tailwindcss/turbopack 4.3.5, shared semantic tokens and selective shadcn source reuse. The header/Button migration is implemented; the unused CSS Modules are removed. app/globals.css maps tokens through @theme inline (for example bg-panel, text-label and text-workflow); styles/tokens.css and design/tokens.json remain the value contract. Source scanning stays inside apps/web. No new visual theme or blanket component installation is included.

The header and layout-only shell map r3 into design/tokens.json and apps/web/styles/tokens.css (49 values). Keep these synchronized; CSS is the runtime mapping, JSON the portable contract. Layout adds library/inspector widths 192/320px, output/status heights 220/24px and 24px grid pitch from the approved desktop reference. IBM Plex Sans 5.3.1 (400/500/600) and Mono 5.3.2 (400/500) remain locally bundled Latin normal assets. No token generator or additional styling framework is introduced. Additional scripts, light mode and unshown execution-state colors remain unselected. Generated Stitch code remains reference material, not an architecture authority.

Current component contract: Button accepts native button props plus CVA-derived primary/secondary variants; default type is button, height 32px, control radius 4px and font 12px/500. Primary uses mint with dark text; secondary uses input surface, subtle border and primary text. Disabled buttons are visibly dimmed and use native disabled semantics; enabled controls expose a mint focus outline. It adapts the reviewed native shadcn Button branch; provenance/license and omitted unused features are in docs/THIRD-PARTY.md. lib/utils.ts uses clsx/tailwind-merge with explicit custom text/spacing/radius names. WorkspaceHeader owns 36px navigation/40px toolbar rows, the approved symbol/wordmark and title/status slots, styled with Tailwind. Compact rows may wrap; no mobile graph interaction is implied. These components contain no workflow requests or persistence.

EditorWorkspace contains the frame and searchable preview NodeLibrary. Desktop columns remain unchanged; approved compact stacking remains, with a 448px library, fixed header/search and scrollable results. WorkflowEditor renders canvas, the output children slot and a read-only inspector without a wrapper altering Grid or compact order. Four sample nodes are movable and individually inspectable by pointer or keyboard; positions/selection reset on reload. Output remains a placeholder. Status labels the guest/layout state without execution counts or saved claims. No editable configuration forms, execution logic or panel toggles exist.

Library contract: five flat borderless preview rows, approved category hues on 16px Phosphor regular icons, 13px medium titles and 12px descriptions/category labels. Mint indicates search focus. No fake selected state, add buttons, drag grips or pointer affordance. Shared Input adapts reviewed native shadcn source to 32px height, input surface, subtle border, 4px radius and visible focus; native props and an explicit search label are retained. Query matching is local/trimmed/case-insensitive across titles only, following the owner's implemented scope. Empty guidance and polite result-count semantics are approved-increment state adaptations. Source/license are in docs/THIRD-PARTY.md. Phosphor 2.1.10 uses explicit CSR imports within the client library subtree.

Playwright remains deferred; the reviewed library increment adds only Phosphor. Prior header/layout evidence remains under r3/verification. Current default/filter/empty and compact captures are under node-library-2026-12-23, with real-input filtering, keyboard/live-region semantics, preserved owner title/other regions, local scrolling and no search/external requests checked. These are installed-Chrome checks, not approved baselines, Playwright results, actual screen-reader speech tests or full-editor conformance. Owner rendered review and learning exercises remain pending.

## Agent handoff

Read the relevant OpenSpec change and inspect actual code. If significant UI work has no approved reference, prepare/review the design first. If Stitch is unavailable, approved local references remain usable; report missing information instead of inventing it. Never mark a design, deviation or screenshot baseline approved on the owner's behalf.
