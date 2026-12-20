# Design

## Context
See proposal.md for motivation and specs/editor-workspace/spec.md for observable behavior. Current code is a strict-TypeScript Next.js app with plain CSS and a single server-rendered welcome component. No graph/state/query library, self-hosted font package, icon library or Playwright is installed. The foundation change is complete but unarchived; do not archive it or reconcile unrelated specs as a side effect of this work.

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

### 1. Semantic CSS tokens and local font assets
Map the approved roles into apps/web/styles/tokens.css, with fonts imported through the root layout. Use plain CSS/CSS Modules for feature layout, retaining the existing toolchain. Proposed runtime assets: @fontsource/ibm-plex-sans (400/500/600) and @fontsource/ibm-plex-mono (400/500). They self-host assets and avoid build/runtime calls to Google Fonts. Verify licenses, current versions and exact imports before installation; record pinned versions in the lockfile.

Alternatives: repeating colors throughout components is initially simple but creates drift; a large theme/token generator is unnecessary for one app/theme. Tailwind adds a toolchain the owner has not chosen. Google-hosted build fonts add network dependence. Token names express purpose, not future theme architecture. Record the adopted contract in design/tokens.json plus DESIGN.md when implementing; document CSS as the runtime mapping and check matching values without introducing a speculative generator.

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
    components/editor-workspace.module.css
    fixtures/workspace-preview.ts
    interfaces/workspace.ts
  e2e/workspace-shell.spec.ts
  playwright.config.ts
```

Use named exports except route conventions, typed native props for basic controls, accessible names for icon-only buttons and visible keyboard focus. Shared UI has no feature or HTTP imports. Prefer composition over a large all-purpose Panel component. The owner can split a file further when there is a genuine second responsibility, not to satisfy a folder template.

### 5. Icons, verification tooling and installation scope
Propose @phosphor-icons/react for consistent outline icons rather than copying Stitch's generated SVG set. Use a small explicit set, correct server/client entry points and consistent size/weight. Recreate the small approved brand mark as an isolated component; no new brand exploration.

Propose @playwright/test as a web development dependency with a pinned Chromium runtime for deterministic functional/visual checks. Browser installation is separate from package installation. Resolve supported versions and review the exact install command before applying the approved task; no installs during planning. No Vitest/Jest, component framework, state/graph libraries or formatters are included in this change.

Sources checked while planning: [Fontsource IBM Plex Sans](https://github.com/fontsource/font-files/blob/main/fonts/google/ibm-plex-sans/README.md), [Phosphor React](https://github.com/phosphor-icons/react), [Playwright setup](https://playwright.dev/docs/intro), [browser setup](https://playwright.dev/docs/browsers). These establish capabilities; package/version compatibility still needs resolution at the implementation step.

### 6. Responsive containment without additional design work
At 1200px and above, show the desktop side panels by default. Below 1200px, start with side panels hidden and use visible toolbar toggles to show one at a time in the content area; do not introduce a modal/drawer framework. Keep local graph/JSON overflow inside their regions. Compact header controls can reduce labels/wrap as needed while preserving names and keyboard access. This is an implementation adaptation of r3, not a new design direction; capture it for review. Full mobile graph editing remains deferred.

## Learning path and gated increments
Starting point: owner reports comfort with props/state. New focus: design-token semantics, CSS sizing/overflow, server/client boundaries, focus restoration, fixtures versus domain state, and meaningful visual verification.

1. Tokens/fonts and header. Explain why semantic tokens differ from repeating hex values and why fonts affect screenshot measurements. Agent demonstrates the small brand/header composition and a typed control; owner builds the adjacent workflow-title/status region from those patterns. Stop to review their code before dependent layout work.
2. Grid shell and scrolling. Explain track sizing and minmax(0,1fr) with a small overflow example. Owner places the status region in the Grid and diagnoses why a long input can widen a column. Agent reviews and helps fix it. Stop at the explanation/check.
3. Panel visibility. Explain state ownership beyond the owner's existing props/state knowledge and the server/client boundary. Agent demonstrates one toggle; owner adds the execution collapse/reopen callback with focus behavior. Review and test before continuing.
4. Specimen regions and verification. Complete the agreed preview composition, then have the owner trace a toggle from button to state to changed layout. Demonstrate a failing bounds/screenshot check and how to determine whether the failure is code, fixture, font or environment.

Each slice stops at its meaningful checkpoint; do not batch through the entire change because tasks exist. Owner exercises remain pending until actually attempted or explicitly delegated. Offer progressive hints and explain code/failure flow; do not silently write their assigned code. A request to delegate a slice changes ownership for that slice, not future teaching preferences.

## Risks / Trade-offs
- [Sample UI mistaken for a working engine] → Visible sample captions, readonly data and disabled future actions; execution APIs are absent.
- [Approved screenshot differs from accessible disabled/compact states] → Record the planned differences above, capture actual results and review material discrepancies.
- [Long mono values overflow] → min-width:0, constrained input grids, scoped scrolling; test inspector/page bounds.
- [Font or icon assets fail/change layout] → Self-host selected weights, pin dependencies and verify loaded fonts before capture; do not use CDN scripts from exports.
- [Panel focus becomes hidden] → Keep stable toolbar toggles and return focus from internal close controls; test keyboard activation.
- [Owner exercise gets completed by the agent] → Explicit task ownership and stop checkpoints; never mark understanding from an agent-written implementation.
- [Snapshot baseline hides implementation errors] → First compare the app to approved r3 and expected scope differences; owner reviews the rendered result before a browser baseline is promoted.

## Verification
Run workspace lint, strict type checking and production build, then focused Playwright checks for guest entry, disabled future actions, panel collapse/reopen, keyboard focus, unchanged specimen data and layout containment at 1440×900, 1024×768 and 390×844. No real API, account, key or external recipient is used. Check locally loaded fonts, grid styling and inspector bounds.

Capture the actual app at 1440×900, compare side-by-side/overlay with the approved local reference, and document differences instead of asserting pixel equivalence across renderers. Capture compact states to verify containment without requiring new mockups. Do not introduce a screenshot regression baseline until the owner reviews the rendered application. Record actual commands/results and unverified behavior separately from planned checks.

## Migration Plan
After plan approval, implement only the next agreed slice. Replace the welcome component when its shell replacement is ready; remove its unused styles in that same scoped change. Existing guest access remains. Preserve the starter in version history rather than maintaining a second unused route. Revert the slice's code/manifest/lockfile changes if it fails review; no data migration, deployment or destructive operations are required. Leave the unrelated completed foundation change unarchived until separately reviewed.
