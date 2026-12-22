# Proposal

## Why
The owner has approved Precision Workspace r3, but the application still renders the temporary starter page. A small workspace shell makes the approved design tangible while teaching layout, component composition and state ownership before introducing graph mechanics.

## What Changes
- Phase 1: replace the root starter view with a guest workspace shell using the approved r3 design, preserving page → feature container → components.
- Render toolbar, flat categorized library, canvas area, inspector, execution dock and status bar. Use explicitly labeled sample graph/configuration/output as a visual specimen, not a running engine.
- Add accessible panel toggles and execution collapse/expand; constrain scrolling and form widths. Keep narrow-window access usable without new mobile mockups or full mobile graph editing.
- Establish the approved semantic CSS tokens and minimal reusable controls; propose self-hosted IBM Plex fonts, Phosphor icons and Playwright development tooling, pending implementation-plan approval and version checks.
- Owner-selected styling revision: migrate the initial CSS Module header/Button to Tailwind with the existing semantic tokens. Adopt shadcn components selectively, beginning with a reviewed Button implementation fitted to Orqen; add complex controls only when needed. Preserve approved typography, dimensions, semantics and local font assets. Resolve compatible tooling/dependency versions before installation; this planning revision installs nothing.
- Teach in gated slices. The first CSS Module example is historical evidence, not the future styling direction. Migrate styling before resuming owner title/status practice; explain utilities as ordinary CSS and review the source of adopted controls. Owner practice remains pending and must not be silently completed.
- Non-goals: adding/moving/connecting/deleting nodes, drag behavior, editable workflow configuration, HTTP calls, persistence, authentication, email, panel drag-resizing, light theme and production deployment. Disabled future actions must not imply working functionality.
- Current reviewed increment: the owner approved the layout-only shell with labeled placeholder regions, then explicitly approved stacking all regions below 1200px until panel toggles are implemented. Replace the starter now; sample nodes/configuration/output remain a later substep. No new dependencies or functionality are included.

## Capabilities

### New Capabilities
- `editor-workspace`: guest workspace regions, panel visibility, responsive containment and honest specimen presentation.

### Modified Capabilities
None. The earlier foundation change is complete but not archived; its guest-entry proposal remains historical, and its starter-content text is intentionally replaced by this change. No main capability specs exist yet.

## Impact
Touches apps/web route composition/layout/CSS, editor feature components/containers/hooks/fixtures and minimal shared UI. Proposed additions affect web dependencies and workspace lockfile; no installation occurs during planning. Playwright/browser setup is a separate task within the reviewed implementation plan. Approved design paths and the owner's learning baseline are recorded in design.md and docs/LEARNING.md. No server APIs or data storage are introduced.
