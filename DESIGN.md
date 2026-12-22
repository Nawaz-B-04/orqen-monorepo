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

## Design-system implementation

Styling implementation: Tailwind 4.3.5 with @tailwindcss/turbopack 4.3.5, shared semantic tokens and selective shadcn source reuse. The header/Button migration is implemented; the unused CSS Modules are removed. app/globals.css maps tokens through @theme inline (for example bg-panel, text-label and text-workflow); styles/tokens.css and design/tokens.json remain the value contract. Source scanning stays inside apps/web. No new visual theme or blanket component installation is included.

The header and layout-only shell map r3 into design/tokens.json and apps/web/styles/tokens.css (49 values). Keep these synchronized; CSS is the runtime mapping, JSON the portable contract. Layout adds library/inspector widths 192/320px, output/status heights 220/24px and 24px grid pitch from the approved desktop reference. IBM Plex Sans 5.3.1 (400/500/600) and Mono 5.3.2 (400/500) remain locally bundled Latin normal assets. No token generator or additional styling framework is introduced. Additional scripts, light mode and unshown execution-state colors remain unselected. Generated Stitch code remains reference material, not an architecture authority.

Current component contract: Button accepts native button props plus CVA-derived primary/secondary variants; default type is button, height 32px, control radius 4px and font 12px/500. Primary uses mint with dark text; secondary uses input surface, subtle border and primary text. Disabled buttons are visibly dimmed and use native disabled semantics; enabled controls expose a mint focus outline. It adapts the reviewed native shadcn Button branch; provenance/license and omitted unused features are in docs/THIRD-PARTY.md. lib/utils.ts uses clsx/tailwind-merge with explicit custom text/spacing/radius names. WorkspaceHeader owns 36px navigation/40px toolbar rows, the approved symbol/wordmark and title/status slots, styled with Tailwind. Compact rows may wrap; no mobile graph interaction is implied. These components contain no workflow requests or persistence.

EditorWorkspace now replaces the temporary starter body with labeled preview regions. At >=1200px, the library/inspector span both central rows and the canvas sits above output. Below 1200px, the owner explicitly approved one-column stacking until later panel switching. WorkspacePlaceholder is feature-local preview scaffolding, not a generic production panel API. WorkspaceStatusBar labels the guest/layout state without execution counts or saved claims. There are no graph specimens, configuration forms, execution logic or panel toggles yet.

The standing Playwright deferral/no-new-dependency scope is retained for this increment. Initial header evidence remains under r3/verification/header-slice-2026-12-21 and tailwind-header-2026-12-22; current layout evidence is under layout-preview-2026-12-22. Installed-Chrome inspection confirmed r3 desktop dimensions, stacked reachability, scoped scrolling and keyboard focus at the three agreed viewports. These are actual partial-app captures, not approved baselines, Playwright results or proof of full-editor conformance. Owner rendered review and layout diagnosis practice are pending.

## Agent handoff

Read the relevant OpenSpec change and inspect actual code. If significant UI work has no approved reference, prepare/review the design first. If Stitch is unavailable, approved local references remain usable; report missing information instead of inventing it. Never mark a design, deviation or screenshot baseline approved on the owner's behalf.
