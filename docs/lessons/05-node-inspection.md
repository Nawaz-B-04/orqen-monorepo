# Lesson 05 — selecting a node and deriving its inspector

Phase 1, bounded read-only inspection. The owner delegated this increment as a worked demonstration; implementation is not evidence of owner practice or understanding. Graph creation, configuration editing, saving and running remain future work.

## Problem and simplest solution

The canvas already knew the current nodes, while the inspector was a separate placeholder. Putting a selected ID inside the canvas alone would not let its sibling read it. We moved the existing state to their nearest small shared parent, WorkflowEditor. This is lifting state: changing who owns a value so both children can receive what they need.

The existing functional updater is preserved. React Flow reports changes; changes.applyTo(currentNodes) computes the next current array. “Functional updater” means passing the setter a function that receives current state, so quick drag updates do not use an outdated captured array.

## Actual file and data flow

EditorWorkspace stays server-rendered and passes its output placeholder as WorkflowEditor's children. A React Fragment adds no wrapper element: canvas, output and inspector remain direct Grid children in the same compact order.

WorkflowEditor stores nodes and selectedNodeId. For example, clicking Fetch profile reports 'fetch-profile'; selectedNodeId changes; nodes.find finds that exact instance; NodeInspector receives its current data. Repeating the click keeps the selection. Missing/null identity yields undefined and empty guidance. A new node object is not copied into a second state variable.

Why derive data? If future configuration edits change a node, the inspector will read the same current nodes array. A copied selected node could keep its previous title/summary. For four nodes, a direct find is clearer than an index, effect or store.

The type 'http-request' identifies a category. The ID 'fetch-profile' identifies one instance. Two HTTP request instances can share a type while requiring different IDs. Selection must use identity.

WorkflowCanvas receives typed nodes/change/selection props. Its onNodeClick and onNodeDragStart callbacks report an ID; onPaneClick clears it. WorkflowSelectionContext passes that ID to custom node views nested inside React Flow. Context carries an existing value down the tree; it is not another state owner. It avoids rewriting node.data or mapping an extra presentation array on every drag. nodeTypes remains registered outside rendering.

## Focus is different from selection

Tab reaches the React Flow node wrapper with its accessible button name. Tab alone changes focus, shown by an outer ring. Enter/Space chooses the node, adding its mint border and showing inspector details. Escape clears selection while focus remains. A small canvas-scoped key handler supplies this behavior; built-in keyboard movement is disabled so inspection keys cannot move nodes. Native viewport controls retain their keys. Nodes describe the keyboard instructions and the current polite selection status; accessibility tree names/roles were checked, not actual screen-reader speech.

## Limitations and alternatives

This uses local state, fixed sample edges and existing metadata. Refresh clears it. A global store could coordinate many distant regions later, but does not solve a current need here. React Flow's native selection is another option; it would require defining controlled selection-change, multi-selection and keyboard movement contracts. We keep one application selection owner for this increment.

## Debug a realistic failure

If the inspector shows an old node after a click, inspect the event's ID, the selected ID, and whether the current nodes contain it. Do not fix it by storing another copy of the data. An unavailable ID should show guidance rather than dereference undefined.

If a test clicks the wrong node, compare its actual bounding rectangle and the element under the pointer. Our first helper centered individual nodes with scrollIntoView, which scrolled nested React Flow containers and made the pending click stale. Scrolling only the outer canvas fixed the helper; the application selection callbacks did not need changing.

If a long summary widens a panel, inspect min-width, wrap-anywhere and which region owns overflow. The temporary test injected a long unbroken value into the isolated page's current state, checked the full text and containment, then reloaded; production fixtures were never edited.

## Actual verification and optional practice

Lint, typecheck, production build and fixture/token checks passed. Installed Chrome checked pointer/keyboard selection, clear/fallback, dragging/edges, disabled graph actions, viewport/search preservation, refresh reset, long values and three-viewport containment. See design/references/node-inspection/r1/verification/2026-12-29/REVIEW.md for evidence and limits; no Playwright or baseline approval is claimed.

Optional later exercise: imagine a second HTTP node with a different ID. Predict what changes when selection stores the type instead of the ID, then trace the correct ID through WorkflowEditor -> WorkflowCanvas -> NodeInspector. No owner response or completed exercise is recorded.
