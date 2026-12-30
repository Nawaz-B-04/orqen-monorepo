# Read-only workflow canvas

Update 2026-12-29: the original read-only example below is historical. You subsequently wrote local node state and a position-change handler, enabled dragging and reported attached edges moving correctly. You delegated callback typing and remaining copy/verification. The canvas now passes current state rather than fixtures directly. Flow: drag -> typed NodeChangeset -> functional setNodes -> updated nodes prop -> node/edge rerender. Fixtures provide initial data; refresh resets it. Browser evidence is in r3/verification/node-dragging-2026-12-29. No saving, creation/deletion, connection editing or execution is implemented. Your explain-back connected the missing callback with missing state updates; deeper understanding and earlier exercises remain unassessed. Optional later exercise: move a node, predict what Fit view versus page refresh will change, then observe it. No answer is required to count the delegated verification as complete.

We are in Phase 1, building the editor's visual workspace. This increment replaces the canvas placeholder; it does not implement a workflow engine, HTTP execution or saved workflows. The inspector and execution output remain placeholders.

## Definitions, instances and connections

`data/node-library.ts` describes available kinds, such as HTTP Request. `fixtures/workflow-preview.ts` describes four particular instances. `fetch-profile` is an instance ID; `http-request` is its kind; `Fetch profile` is its display title. A title can change without breaking a connection because edges reference IDs.

An edge contains `source` and `target` instance IDs. `sourceHandle` and `targetHandle` identify the attachment points on those instances. For example, `fetch-pick` connects the `out` handle of `fetch-profile` to the `in` handle of `pick-fields`. The type controls appearance/routing, not execution order semantics in a future engine.

## Actual file flow

`app/page.tsx` -> `EditorContainer` -> `EditorWorkspace` -> `WorkflowCanvas` -> React Flow -> `WorkflowPreviewNode`.

The page/container/workspace remain Server Components. `WorkflowCanvas` creates a small Client Component boundary because viewport controls use browser events. Its imports are included within that boundary. The preview interface deliberately uses React Flow's types: this is a view model, not a backend or engine contract. A future independent engine must not import React Flow.

`NodeTypeIcon` shares the existing icon/color mapping between a catalog row and a canvas instance. It exists because two real callers now need the same mapping. Search remains owned by `NodeLibrary`; no canvas state is passed through it.

## Why use React Flow?

The simplest static diagram could use positioned HTML and SVG lines. Once zoom, pan, fitting, measured handles and directional edges are required, maintaining their coordinate transformations becomes substantial UI work. React Flow supplies that infrastructure. We still own the visual node component, tokens, fixture data and application behavior.

Passing fixed `nodes`/`edges` without update handlers, together with disabled editing props, makes this diagram read-only. React Flow owns the viewport internally; zooming changes the view transform, not the fixture positions. No `useState`, service or application-wide store is needed here. Its internal Zustand dependency does not establish a project-wide state architecture.

All nodes say `Preview · not run`. A displayed GET summary is text; it never sends an HTTP request. A conditional node is terminal in this specimen; true/false branches are future work. No apparent execution result should be inferred from the preview.

## Failure investigation

A blank diagram often means its parent has no usable height. Inspect `#workflow-canvas` bounds first; the desktop Grid provides its height, while the stacked layout uses 320px. Then inspect node IDs and edge endpoints: duplicate IDs or a missing target/handle can prevent correct connections. Use the console and DOM evidence rather than adding arbitrary timeouts or state libraries.

An unresponsive page wheel can mean the diagram is consuming scroll. This increment disables wheel/pinch/double-click zoom and permits page scrolling. Explicit zoom/fit controls remain available. Panning the background changes only the viewport. On a narrow screen the fitted diagram is smaller; this is containment, not a complete mobile editing experience.

## Your checkpoint

In `fixtures/workflow-preview.ts`, find the `fetch-pick` edge. If you wanted that edge to connect Fetch profile directly to Is active?, which field and value would change? Explain why changing the node's displayed title would not reconnect anything. Predict first; no code change is needed yet.

This is an offered exercise. An agent-written example does not demonstrate owner understanding. Rendered review and the answer remain pending.
