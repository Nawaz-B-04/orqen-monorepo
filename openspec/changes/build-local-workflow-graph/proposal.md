# Proposal

## Why

Phase 1 currently permits moving and inspecting a fixed sample, but guests cannot build their own graph. The next coherent milestone is the full local add -> connect -> inspect/move -> delete journey, so the owner can review the combined experience instead of isolated UI atoms.

## What Changes

- Activate library entries as accessible add actions; each activation creates a separate instance, selects it and places it within the current canvas view.
- Keep nodes and edges locally editable. Connect supported output/input handles; reject missing endpoints, reversed/unsupported handles, self-links, duplicate links, occupied inputs and cycles with useful feedback.
- Select a node or edge, delete it through an explicit inspector action or a canvas-scoped Delete key, and clean up incident edges/selection atomically. Support an empty graph and adding again.
- Preserve title-only search, node movement, focus/selection distinction, guest access, approved tokens, Workflow Project 1 and stacked compact layout. Refresh restores the original sample.
- Non-goals: editable node configuration, execution, full executable-workflow validation, typed data ports/branch routing, persistence/import/export, edge reconnection, undo/redo, library drag-and-drop, touch/mobile editing, backend, global store or new runtime dependencies.
- Owner authorized proposal preparation, not implementation of a different contract. The separately requested hook/formatter maintenance is complete. This proposal has one milestone review with small internal teaching steps; significant UI state references need approval before feature code.

## Capabilities

### New Capabilities

- `workflow-graph-editing`: Local node creation, structural connection validation and safe node/edge deletion.

### Modified Capabilities

None: no canonical capability specs are archived yet. This explicitly supersedes fixed-topology/no-creation/deletion limits in the in-flight shell and node-inspection changes only after implementation/verification. Reconcile those overlaps before coding/archive; do not mark their unrelated tasks delivered.

## Impact

Affected existing files: editor-workspace, workflow-editor, workflow-canvas, node-library/row, node-inspector, preview-node/selection context, use-workflow-editor, feature view types/fixtures and focused globals if needed. Add only used feature-local creation/graph helpers and a structural-rule test harness. Existing React/React Flow APIs and Node/TypeScript tooling are sufficient; no installation proposed.

UI impact is significant: actionable library rows, handle connections, selected edge/deletion controls, invalid-connection feedback and empty-canvas state. Reuse Precision Workspace r3 and node-inspection-r1 contracts; review the locally preserved graph-editing-r1 state addendum before implementation. No remote design work is authorized or required by this plan.

Learning objective: definition versus instance, immutable coordinated graph updates, endpoint identity, directed paths/cycle checks and focused event boundaries. First small step: implement/test instance creation through useWorkflowEditor; subsequent steps build toward the complete journey without repeated visual approvals for each callback. Guided owner practice resumes unless the milestone is explicitly delegated.
