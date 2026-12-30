# Proposal

## Why

Phase 1 has movable sample nodes, but the inspector is still a placeholder. Selecting a node and inspecting its existing data is the smallest useful bridge between canvas interaction and future configuration editing.

## What Changes

- Allow one sample node to be selected, with pointer and keyboard access, and clear selection from the empty canvas or Escape.
- Show the selected node's existing title, type label and summary in a read-only inspector; show guidance when nothing is selected.
- Preserve dragging, attached edges, title-only library search, Workflow Project 1, approved tokens and compact stacking. Reload resets selection and positions.
- The owner authorized planning, then explicitly approved node-inspection-r1 states, continuation on feature/canvas-ui and completion as a worked demonstration before reviewing further changes. Actual rendered review remains separate.
- Non-goals: adding/deleting/connecting nodes, editing configuration, panel toggles, persistence, execution, backend work and dependencies.

## Capabilities

### New Capabilities

- `node-inspection`: Single-node selection and local read-only inspection of sample node metadata.

### Modified Capabilities

None: the canonical capability inventory is empty. The in-flight editor-workspace change remains separate and unarchived; its fixed-graph limits remain except for the explicitly proposed selection behavior.

## Impact

- Files: workflow-canvas.tsx, workflow-preview-node.tsx, editor-workspace.tsx and app/globals.css; new feature-local workflow-editor.tsx, node-inspector.tsx and workflow-selection-context.ts under apps/web/features/editor/components. Documentation/verification records accompany the implementation.
- No new dependency, API, credentials, storage or global store. Preserve the owner's state updater while moving its ownership only as explained in design.md.
- UI impact is significant: new selection interaction and inspector content. Approved Precision Workspace r3 covers the desktop selected-node border and inspector shell/header. The owner-approved node-inspection-r1 addendum covers read-only summary, empty inspector and keyboard-focus states; approval evidence is local. No Stitch generation or remote writes occurred.
- Learning objective: state ownership, typed callbacks, selected identity versus duplicated data, and server/client boundaries. First teachable slice: trace node ID to derived node data; owner practices the ID lookup after an agent explanation, before wiring interactions.
