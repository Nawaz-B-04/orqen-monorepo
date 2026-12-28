# Design

## Context
Current ownership override (2026-12-23): owner requested independent search implementation. The agent solution was removed from NodeLibrary; Input/catalog/row/empty-state scaffolding remains, with matches temporarily set to NODE_LIBRARY. The implementation description below records the prior worked solution/target flow, not current working filtering. Owner must implement query state, controlled binding and derivation; tasks 2.6/2.7 are reopened. Do not supply the solution without an explicit request. Existing filter specs remain the eventual contract and prior browser evidence remains historical.

See proposal.md for motivation and specs/editor-workspace/spec.md for observable behavior. The app now renders the frame and searchable preview NodeLibrary using local IBM Plex, semantic tokens, Tailwind, adapted shadcn Button/Input and explicit Phosphor icons. NodeLibrary alone owns client query state; page/container/workspace remain server components. Canvas/inspector/output remain placeholders. Graph/global-state/query libraries and Playwright are absent. Owner rendered/field-state review is next, not graph/panel interactions. The foundation remains complete but unarchived; do not reconcile unrelated lifecycle work as a side effect.

The owner approved r3 as the design reference and self-reported comfort with React props and state. Use that starting point; do not repeat an introductory props/state lesson or infer broader mastery. Every coding slice has a learning checkpoint.

## Goals / Non-Goals
**Goals:** translate approved visual structure into our own reusable components, teach layout/state ownership, provide honest specimen content and demonstrate panel visibility with local state.

**Non-Goals:** graph mechanics, workflow engine contracts, editable request configuration, storage, backend/auth/email, light mode, drag-resizing, new design directions or mobile mockups. Sample graph nodes/edges are presentation fixtures, not an early engine model. No production deployment.

## Approved design and scoped differences
- Reference: design/references/precision-workspace/r3/desktop-1440x900.png.
- Approval: design/references/precision-workspace/r3/approval.md.
- Screenshot SHA-256: `792044014dab7f521d1c8fb14cb0821a7b522e3dc6f4cf38aa8da4fd5e1b9bf0`.
- Source/contract: r3/stitch-reference.html and requested-system.json are reference material. Do not execute/copy its scripts or bring the Tailwind CDN into the app.
- Approved desktop presentation: app #101112, canvas #131415, panels #18191B, nodes #202224, inputs #121314, borders #303236, main/secondary text #E8E9EB/#A1A5AB, mint #79D9B4; category palette and separate success #8DBB93. IBM Plex Sans UI13px/20px, secondary12px/16px, workflow title14px/20px, nodes13px medium, panel headings13px semibold; 32px controls, 224px sample nodes, 6px node radius, 24px local SVG grid.
- At 1440×900 use 36px navigation + 40px toolbar, 192px library, 320px inspector, 220px execution dock and 24px status bar. Preserve the r3 sample graph, fields and output for visual comparison.
- Planned scope differences for implementation review: unobtrusive visible sample-content captions; disabled unsupported actions/fields/drag indicators; working panel toggles; narrower-window adaptation. Do not pretend the sample success panel is a real run. No fresh mobile mockups are needed. Owner review of this proposal covers these explicit differences; do not invent further material deviations.

## Decisions

### Owner-approved node-library increment (2026-12-23)
The owner approved preparing/implementing the proposed five preview rows, approved category colors/icons, controlled search and empty result state. Significant UI reuses design/references/precision-workspace/r3/desktop-1440x900.png, approval.md and its flat library/search appearance. Native focus, clear preview copy and the no-results state use existing tokens; no new identity, mobile mockup or regression baseline is approved. Rows are readable list content, not fake Add buttons, selected graph nodes or draggable items. Preserve the owner's current workflow title (Workflow Project 1). Canvas/inspector/output remain placeholders and unavailable workflow actions remain disabled.

Files/data flow: EditorWorkspace (server) -> NodeLibrary (client boundary, query state) -> derived filtered catalog -> NodeLibraryRow and shared Input. Plain typed entries live in features/editor/data/node-library.ts; their cross-file contract lives in interfaces/node-library.ts. Catalog IDs identify definitions, not created graph nodes. NodeLibrary imports static data and explicit Phosphor icon modules; no functions/icons cross server props. Input forwards native input props and has no feature imports. Keep page/container/workspace server components. Search is synchronous over five entries: trim/lowercase query, literal substring match on title/description/category, empty query shows all, unmatched query shows guidance, clearing/reload resets the view. Derive results, categories and counts rather than storing them separately. No effects, debounce, query library, global store, persistence or network service is justified.

Dependency/source: @phosphor-icons/react 2.1.10 (MIT, declared React/React DOM >=16.8, Node >=10) is the one new package for the approved Phosphor direction. Use explicit client icon imports per its official guidance rather than compiling its whole export surface. Shared Input adapts reviewed https://ui.shadcn.com/r/styles/new-york-v4/input.json, SHA-256 b1fffa12ba72ce30a291749012b47235eda110648b8106725ced22b5b31c8f1b; retain native props/data-slot/class merging and the existing MIT notice. Adapt to 32px controls, Orqen surfaces, compact type and mint focus; omit unneeded default theme/error/file variants. No shadcn CLI or extra dependency is needed for this adaptation.

Layout/states: keep 192px desktop library and the current desktop grid. Use a fixed header/search area and separately scrollable results. Below 1200px, retain approved stacking and allow a 448px library region for usable rows/search instead of the old 176px placeholder. Label the search and associate the preview limitation; announce result count politely. Non-interactive rows need no tab stops, pointer cursor or drag grip. Search stays keyboard reachable, and results can be focused/scrolled. Category hues remain confined to icons; mint indicates focus. Empty result text is plain compact content. Existing Playwright deferral remains; use installed-Chrome inspection, not claimed Playwright/baseline evidence.

Learning/verification: explain controlled value/onChange, useState, derived filter/map results, stable definition keys and client boundaries. Agent demonstrates the feature; owner exercise is a small catalog/filter prediction after review, not silently implemented. Alternatives are repeated hardcoded rows (drift), storing filtered results (stale duplicate state), effects/debounce/global stores (unneeded for five items), and fuzzy search (unrequested semantics). Verify initial five rows, case/whitespace handling, name/category/description matching, no results including literal special characters, clear/reload, keyboard focus/results announcement, no graph mutation/requests, unchanged other regions and 1440x900/1024x768/390x844 containment. Run lint/typecheck/build, token/OpenSpec checks and inspect actual default/filter/empty captures against r3. Owner rendered review and learning response remain separate pending evidence.

### Owner-approved layout-only increment (2026-12-22)
The owner approved replacing the starter body with the workspace layout and labeled placeholders before sample nodes/configuration. They explicitly approved stacking all placeholder regions below 1200px until the later panel-switching increment. This is a bounded intermediate layout, not a new mobile graph design or completion of the final compact-toggle contract below. Reuse r3 desktop structure: header, 192px library, flexible canvas, 320px inspector, 220px output and 24px status. No new dependencies or client state. Keep the existing Playwright deferral/no-tool-install preference; use installed-Chrome evidence and label it accurately, with no Playwright/baseline claim. Current guest, layout-preview and containment scenarios can be verified; graph specimens, panel toggles and their keyboard/focus scenarios remain pending.

Files/data flow: app/page.tsx -> EditorContainer -> EditorWorkspace -> existing header/title plus a feature-local WorkspacePlaceholder and WorkspaceStatusBar. Replace/remove EditorWelcome and its unused global styles in this scoped increment; retain the delegated title component. Runtime values stay in styles/tokens.css/design/tokens.json, with Tailwind aliases in globals.css. All content is synthetic static props; no API, storage, hooks or new interfaces/services are needed. Grid coordinates workspace columns/rows; Flexbox arranges header/status rows. Alternatives: absolute placement couples the screen to one viewport; nested Flexbox is possible but complicates the canvas/output and full-height side panels. minmax(0,1fr), min-width:0 and bounded overflow prevent long technical content from pushing the inspector off-screen.

Acceptance/verification: at 1440x900, desktop regions follow r3 bounds, body fits the viewport and long-content scroll stays local. At 1024x768 and 390x844, all placeholder regions stack and remain reachable by vertical scrolling with no horizontal page overflow. Given a fresh guest, opening root shows labeled preview regions instead of the welcome message; unavailable actions remain disabled and no workflow request occurs. Capture/inspect actual app at those sizes, verify a keyboard-visible skip link/scroll region, and run lint/typecheck/build plus token/OpenSpec checks. Keep captures as pending owner review. Explain one overflow failure case and offer the owner a layout diagnosis exercise; status placement in this approved agent-built layout is not owner practice.

### Current slice authorization and verification exception (2026-12-21)
The owner approved starting the tokens/fonts/header slice, including IBM Plex font packages. Runtime assets are pinned to Sans 5.3.1 and Mono 5.3.2 (both OFL-1.1); use Latin normal weights 400/500/600 and 400/500 respectively for the current English specimen. Other scripts/italics need deliberate asset selection when introduced. Phosphor installation remains deferred. When asked specifically about moving Playwright 1.66.1 and its matching Chromium setup forward, the owner replied “no need for playwright right now”. This explicitly defers the repository's normal Playwright requirement for this slice; do not install it, claim those checks passed or adopt screenshot baselines. Run lint, types and production build; any available-browser inspection is supplementary and must be labeled accurately. Later Playwright tasks stay pending. The partial header uses temporary title/status slot content, disabled Export/Run and no undo/redo/notification icons yet; the starter body remains until the layout slice, as the migration plan requires. Full-reference conformance is not claimed at this stage.

### 1. Semantic CSS tokens and local font assets
Keep the approved roles in apps/web/styles/tokens.css and local font imports in the root layout. Map those CSS variables into Tailwind's theme utilities; retain the portable design/tokens.json values and check that the mapping agrees. Define deliberate 13px UI, 12px supporting text, 14px title, 32px controls and approved radii rather than accepting library/default-scale substitutions. Fontsource Sans 5.3.1 and Mono 5.3.2 are already installed; preserve their selected assets and OFL-1.1 licenses. No Google Fonts request is needed.

The owner selected Tailwind and selective shadcn reuse after comparing their other project's styling with the initial CSS Module approach. This supersedes the CSS Modules choice for future feature styling. Utility classes shorten common layout/state declarations but require CSS knowledge and can become verbose; reusable components and semantic utilities keep the contract readable. CSS Modules remain a valid alternative for isolated specialized CSS if justified, not a parallel default styling system. Repeated raw colors risk drift and a token generator is unnecessary. Small globals cover fonts/reset/theme and the provisional starter until its later replacement.

The owner authorized the migration after reviewing this plan. Resolved and installed Tailwind 4.3.5 plus @tailwindcss/turbopack 4.3.5 as dev dependencies, following the installed Next.js 16.5.3 Turbopack guide; do not configure a second PostCSS path. Runtime helpers are clsx 2.1.1, tailwind-merge 3.7.3 (declares Tailwind 4.0–4.3 support) and class-variance-authority 0.7.1. Source/license hashes and the native-only shadcn Button adaptation are recorded in docs/THIRD-PARTY.md. Check preflight, CSS order and actual build evidence before claiming migration success. No CLI/init command or whole shadcn theme is required for this reviewed single-component adaptation.

### 2. Grid for workspace regions; Flexbox for local rows
Use CSS Grid for the main canvas/dock/side-panel composition and Flexbox for toolbars/fields. minmax(0,1fr), min-width:0 and min-height:0 prevent content's intrinsic size from forcing a panel/page wider or taller. Put scrolling on the specific library/inspector/output region. Use native inputs with correct readonly/disabled semantics and labels.

Alternative: one Flexbox tree can work but couples multi-axis layout and nested overflow. Fixed absolute positions across the app duplicate the reference's screenshot assumptions and break window resizing. Small absolute positioning is acceptable inside the read-only graph fixture, with its own scrollable canvas.

### 3. State belongs at the workspace boundary
Keep app/page.tsx and app/layout.tsx server components. The feature container or a small EditorWorkspace client boundary owns local panel visibility and compact-window coordination; presentational regions receive props/callbacks. Begin with useState or a small feature hook, not Zustand. No API client, services or TanStack Query are needed for local specimen data.

Data flow: route → container → workspace hook/state → region components. Toggle click → callback → visibility state update → Grid layout changes. Static fixtures flow as typed props to preview nodes, inspector and execution list. A panel close action restores focus to its visible toggle.

Alternative: each panel owning visibility independently prevents toolbar coordination; a global store would solve that but adds machinery before there is shared graph state. Revisit store requirements when graph editing arrives.

### 4. Minimal component boundaries
Proposed files, created only when used:

```text
apps/web/
  app/layout.tsx, app/globals.css, app/page.tsx
  styles/tokens.css
  components/ui/button.tsx, icon-button.tsx
  components/brand/orqen-mark.tsx
  features/editor/
    containers/editor-container.tsx
    hooks/use-workspace-panels.ts
    components/editor-workspace.tsx
    components/workspace-header.tsx, node-library.tsx
    components/canvas-preview.tsx, node-inspector-preview.tsx
    components/execution-panel-preview.tsx, workspace-status-bar.tsx
    # Feature layout uses Tailwind utilities; add specialized CSS only when justified.
    fixtures/workspace-preview.ts
    interfaces/workspace.ts
  e2e/workspace-shell.spec.ts
  playwright.config.ts
```

Use named exports except route conventions, typed native props for basic controls, accessible names for icon-only buttons and visible keyboard focus. Shared UI has no feature or HTTP imports. Prefer composition over a large all-purpose Panel component. The owner can split a file further when there is a genuine second responsibility, not to satisfy a folder template.

Migrate the initial workspace-header.module.css and button.module.css into semantic Tailwind classes, removing each module only after its consumers migrate. Add lib/utils.ts for cn using clsx/tailwind-merge when used, and CVA for the reviewed Button's variants. Review/pin utility versions compatible with the chosen Tailwind major. Preserve the existing Button props/defaults and primary/secondary variant behavior. The current token/font/brand files remain useful. Runtime adapter configuration and components.json are added only as required by the actual integration, not copied wholesale from FMA.

Adopt shadcn source selectively into components/ui, starting with Button during this migration; understand and own the resulting code. Review any registry/CLI changes and dependencies before applying them, preserving our tokens, native/ARIA props, disabled/focus behavior and explicit client boundaries. Do not import a whole starter/theme, switch fonts/icons or accept larger controls/default styling. Complex Dialog/Select/Tooltip/Tabs primitives are candidates when required; component adoption still needs keyboard, labeling and focus verification. No general application authentication/engine replacement is implied by UI reuse.

### 5. Icons, verification tooling and installation scope
Propose @phosphor-icons/react for consistent outline icons rather than copying Stitch's generated SVG set. Use a small explicit set, correct server/client entry points and consistent size/weight. Recreate the small approved brand mark as an isolated component; no new brand exploration.

Propose @playwright/test as a web development dependency with a pinned Chromium runtime for deterministic functional/visual checks. Browser installation is separate from package installation. Resolve supported versions and review the exact install command before applying the approved task; no installs during planning. The owner's Playwright deferral remains in force for the current header work. Tailwind integration, class utilities and selective shadcn source/dependencies are now in migration scope; no Vitest/Jest, state/graph libraries or formatter installation is included.

Sources checked while planning: [Fontsource IBM Plex Sans](https://github.com/fontsource/font-files/blob/main/fonts/google/ibm-plex-sans/README.md), [Phosphor React](https://github.com/phosphor-icons/react), [Playwright setup](https://playwright.dev/docs/intro), [browser setup](https://playwright.dev/docs/browsers). These establish capabilities; package/version compatibility still needs resolution at the implementation step.

### 6. Responsive containment without additional design work
At 1200px and above, show the desktop side panels by default. Below 1200px, start with side panels hidden and use visible toolbar toggles to show one at a time in the content area; do not introduce a modal/drawer framework. Keep local graph/JSON overflow inside their regions. Compact header controls can reduce labels/wrap as needed while preserving names and keyboard access. This is an implementation adaptation of r3, not a new design direction; capture it for review. Full mobile graph editing remains deferred.

## Learning path and gated increments
Owner delegation (2026-12-22): after asking for clearer product/module context, the owner requested “now do the task”. Implement only the simplified WorkflowTitle step as an agent worked example, not owner practice. It accepts a title string and renders it in the existing title slot, using Customer profile check from approved r3. UI impact is non-significant: no layout, typography, component interaction or token changes; the approved r3 reference is reused. Leave status, Grid and the learning checkpoint pending. Verify lint/typecheck; do not claim fresh screenshot or broader workspace verification for this small composition change.

Starting point: owner reports comfort with props/state. New focus: design-token semantics, CSS sizing/overflow, server/client boundaries, focus restoration, fixtures versus domain state, and meaningful visual verification.

1. Styling migration before owner practice. Retain the completed initial example as historical evidence, then demonstrate how a CSS declaration maps to a Tailwind utility and how our token becomes a semantic utility. Explain cn conflict resolution, typed variants, preflight and ownership of shadcn source. Migrate only the header/Button, verify the existing dimensions and update the exercise instructions. Then let the owner build the adjacent title/status components using the chosen styling conventions; do not write the exercise for them. Stop for review before dependent layout work.
2. Grid shell and scrolling. Explain track sizing and minmax(0,1fr) with a small overflow example. Owner places the status region in the Grid and diagnoses why a long input can widen a column. Agent reviews and helps fix it. Stop at the explanation/check.
3. Panel visibility. Explain state ownership beyond the owner's existing props/state knowledge and the server/client boundary. Agent demonstrates one toggle; owner adds the execution collapse/reopen callback with focus behavior. Review and test before continuing.
4. Specimen regions and verification. Complete the agreed preview composition, then have the owner trace a toggle from button to state to changed layout. Demonstrate a failing bounds/screenshot check and how to determine whether the failure is code, fixture, font or environment.

Each slice stops at its meaningful checkpoint; do not batch through the entire change because tasks exist. Owner exercises remain pending until actually attempted or explicitly delegated. Offer progressive hints and explain code/failure flow; do not silently write their assigned code. A request to delegate a slice changes ownership for that slice, not future teaching preferences.

## Risks / Trade-offs
- [Sample UI mistaken for a working engine] → Visible sample captions, readonly data and disabled future actions; execution APIs are absent.
- [Approved screenshot differs from accessible disabled/compact states] → Record the planned differences above, capture actual results and review material discrepancies.
- [Long mono values overflow] → min-width:0, constrained input grids, scoped scrolling; test inspector/page bounds.
- [Font or icon assets fail/change layout] → Self-host selected weights, pin dependencies and verify loaded fonts before capture; do not use CDN scripts from exports.
- [Tailwind reset or shadcn defaults alter r3] → Check CSS order/preflight, semantic token mapping, inherited typography, 32px controls, native props and compact containment. Compare actual captures with the prior header evidence and approved r3; defaults do not approve visual deviations.
- [Panel focus becomes hidden] → Keep stable toolbar toggles and return focus from internal close controls; test keyboard activation.
- [Owner exercise gets completed by the agent] → Explicit task ownership and stop checkpoints; never mark understanding from an agent-written implementation.
- [Snapshot baseline hides implementation errors] → First compare the app to approved r3 and expected scope differences; owner reviews the rendered result before a browser baseline is promoted.

## Verification
Run workspace lint, strict type checking and production build, then focused Playwright checks for guest entry, disabled future actions, panel collapse/reopen, keyboard focus, unchanged specimen data and layout containment at 1440×900, 1024×768 and 390×844. No real API, account, key or external recipient is used. Check locally loaded fonts, grid styling and inspector bounds.

Capture the actual app at 1440×900, compare side-by-side/overlay with the approved local reference, and document differences instead of asserting pixel equivalence across renderers. Capture compact states to verify containment without requiring new mockups. Do not introduce a screenshot regression baseline until the owner reviews the rendered application. Record actual commands/results and unverified behavior separately from planned checks.

## Migration Plan
After plan approval, implement only the next agreed slice. Replace the welcome component when its shell replacement is ready; remove its unused styles in that same scoped change. Existing guest access remains. Preserve the starter in version history rather than maintaining a second unused route. Revert the slice's code/manifest/lockfile changes if it fails review; no data migration, deployment or destructive operations are required. Leave the unrelated completed foundation change unarchived until separately reviewed.
