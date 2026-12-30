# Proposal

## Why
The owner has approved Precision Workspace r3 and the application now has a guest workspace frame. Incremental library/content and interaction work makes that frame useful while teaching composition and state ownership before graph mechanics.

## What Changes
- Approved next learning increment (2026-12-29, not implemented): owner writes local node state and a position-change handler, then enables dragging existing sample nodes. Fixed edges follow their handles; refresh resets positions. No adding/deleting/connecting/configuring/saving/executing. This explicitly extends the earlier read-only graph scope only for position editing; use existing dependencies and approved node appearance.
- Current approved increment (2026-12-28): replace only the canvas placeholder with four read-only sample nodes and three directional edges using pinned React Flow. Permit viewport pan/zoom/fit, without node editing, execution, persistence or inspector/output implementation. Preserve the owner's title-only library search and Workflow Project 1 title.
- Phase 1: replace the root starter view with a guest workspace shell using the approved r3 design, preserving page → feature container → components.
- Render toolbar, flat categorized library, canvas area, inspector, execution dock and status bar. Use explicitly labeled sample graph/configuration/output as a visual specimen, not a running engine.
- Add accessible panel toggles and execution collapse/expand; constrain scrolling and form widths. Keep narrow-window access usable without new mobile mockups or full mobile graph editing.
- Establish the approved semantic CSS tokens and minimal reusable controls; propose self-hosted IBM Plex fonts, Phosphor icons and Playwright development tooling, pending implementation-plan approval and version checks.
- Owner-selected styling revision: migrate the initial CSS Module header/Button to Tailwind with the existing semantic tokens. Adopt shadcn components selectively, beginning with a reviewed Button implementation fitted to Orqen; add complex controls only when needed. Preserve approved typography, dimensions, semantics and local font assets. Resolve compatible tooling/dependency versions before installation; this planning revision installs nothing.
- Teach in gated slices. The first CSS Module example is historical evidence, not the future styling direction. Migrate styling before resuming owner title/status practice; explain utilities as ordinary CSS and review the source of adopted controls. Owner practice remains pending and must not be silently completed.
- Non-goals: adding/moving/connecting/deleting nodes, drag behavior, editable workflow configuration, HTTP calls, persistence, authentication, email, panel drag-resizing, light theme and production deployment. Disabled future actions must not imply working functionality.
- Prior layout increment: the owner approved the frame/placeholders and stacking below 1200px before panel toggles; the starter was replaced without dependencies or graph functionality. This remains the layout foundation for the library increment below.
- Next reviewed increment (2026-12-23): the owner approved five flat node-library preview rows, category icons/colors, local search and an empty result state. Add one pinned Phosphor package and a reviewed shared shadcn Input adaptation; keep local client search state inside NodeLibrary. No dragging, node creation, workflow configuration, canvas/inspector/output specimens or global state is included. Preserve owner-authored title/content changes.

## Capabilities

### New Capabilities
- `editor-workspace`: guest workspace regions, panel visibility, responsive containment and honest specimen presentation.

### Modified Capabilities
None. The earlier foundation change is complete but not archived; its guest-entry proposal remains historical, and its starter-content text is intentionally replaced by this change. No main capability specs exist yet.

## Impact
Owner handover: the owner now wants to implement search independently. The completed agent search code was removed; Input/catalog/rows/empty presentation remain as scaffolding. Filtering requirements remain the goal, with implementation/reverification pending owner work. Do not silently complete the exercise.

Touches apps/web route composition/layout/CSS, editor feature components/containers/hooks/fixtures and minimal shared UI. Proposed additions affect web dependencies and workspace lockfile; no installation occurs during planning. Playwright/browser setup is a separate task within the reviewed implementation plan. Approved design paths and the owner's learning baseline are recorded in design.md and docs/LEARNING.md. No server APIs or data storage are introduced.
