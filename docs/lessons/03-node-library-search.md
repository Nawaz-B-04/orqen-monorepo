# Slice 3: searchable node library

## Current exercise status

The owner requested to implement search independently. The agent's query state, Input value/change binding and filter implementation have been removed from node-library.tsx. The shared Input, typed catalog, icons, grouping, rows and empty-state presentation remain. The starter now uses matches = NODE_LIBRARY, so typing does not filter yet. The walkthrough below describes the intended flow and prior worked example; it is not proof that the current exercise works. Previous browser evidence belongs to the earlier agent solution.

Phase 1, editor feature, left library panel. The owner approved five preview rows, category icons/colors, shared Input, search and no-results state. This increment demonstrates local interaction; adding or dragging a node, editing configuration and executing a workflow remain future work.

## The flow

```text
Input value = query
    -> onChange receives the browser's text
    -> setQuery updates local state
    -> React renders NodeLibrary again
    -> filter derives matches from the typed catalog
    -> map renders groups/rows with stable catalog keys
```

NodeLibrary is the client boundary because it owns useState and the event handler. Page, EditorContainer and EditorWorkspace remain server components. Importing Input and rows into the client component makes them part of that client subtree; making the entire page client-side is unnecessary. The library imports static data directly, so there is no endpoint, service, TanStack Query, global store or persistence to configure.

## Follow these files

- components/ui/input.tsx: reviewed shadcn native Input adaptation. It forwards native value/onChange/id/ARIA/ref props, combines classes through cn and uses existing 32px control tokens. It owns no query state or editor behavior. Source/license are in THIRD-PARTY.md.
- features/editor/interfaces/node-library.ts: plain definition contract used across data and row components. IDs describe catalog types, not created workflow nodes.
- features/editor/data/node-library.ts: the five definitions. One entry holds title, description and category, making repeated JSX/data drift less likely.
- features/editor/components/node-library-row.tsx: renders a readable list item from a definition and maps its type to an icon/category color. No click handler, tab stop or dragging is advertised while adding nodes is unavailable.
- features/editor/components/node-library.tsx: query state, normalization, derived matches/categories/count, search control and render branches. Complete literal classes let Tailwind detect styles reliably.
- editor-workspace.tsx: composes NodeLibrary in the existing Grid cell. The owner's Workflow Project 1 title is preserved.

## Why derive results?

Only query is state. matches is calculated from the current query and catalog on each render. Storing both query and matches would create two values that could disagree after clearing or catalog changes. An effect to synchronize them would add another update step. With five entries, memoization, debounce, a search service or fuzzy-search package is unnecessary.

trim makes whitespace-only input behave like an empty query; lowercasing both sides makes comparison case-insensitive. includes performs a literal substring comparison across title/description/category, so punctuation such as [.*] is not executed as a regular expression. Empty query matches every entry. Categories are derived from matches using Set to remove duplicates while preserving their first appearance. Stable catalog IDs are React keys; array indexes would be a poor identity when filtering changes positions.

The reusable Input is a field control, not a universal form manager. A later HTTP form will pass its own value/change handler into the same control; it will update node configuration instead of this library query. Form validation/state ownership is a later reviewed increment.

## States and accessibility

Search has an associated Search nodes label and a visible focus outline. A status region exposes a polite result count; an empty match list shows plain guidance. The result region is keyboard-focusable and scrolls without hiding the fixed header/search. Icons are decorative because row text names each type. Native search behavior is retained; no unimplemented keyboard shortcut is shown.

Desktop retains the 192px library. Compact layout remains stacked, with a 448px library and internally scrollable results. Categories/icons use approved r3 tokens; mint is reserved for search focus and primary actions. Phosphor 2.1.10 is the one added package, with explicit CSR imports so the whole icon export surface is not compiled unnecessarily.

## Failure/debugging examples

If the field cannot be typed into, inspect whether its controlled value has an onChange that updates the same state. If a value changes but rows do not, inspect normalization and the fields used by filter before adding an effect. If results look stale after clearing, check for duplicated results state. If a category title repeats or disappears, inspect group derivation and stable keys. If a field is clipped, inspect min-width and the scroll region rather than widening the page.

Agent verification passed lint/typecheck/build, 49-token mapping and eight real-input browser cases at 1440x900, 1024x768 and 390x844, plus reload, keyboard focus, polite accessibility semantics, no search requests, unchanged other regions and no horizontal page overflow. Captures/audit are under r3/verification/node-library-2026-12-23. Playwright remains deferred; no baseline/rendered approval or actual screen-reader speech result is claimed.

## Your implementation task

Work only in features/editor/components/node-library.tsx initially. Own the current search text, connect the Input to it and replace the temporary matches assignment with your derived result list. Keep title/description/category matching case-insensitive, treat surrounding/whitespace-only input sensibly, and retain the existing empty state. No new dependency, backend call or global store is needed. The TODOs identify the missing parts without providing the implementation.

Check these outcomes: HTTP matches the request row; branch matches Condition's description; utilities matches Delay's category; unmatched text shows the empty state; clearing restores all five rows. Once connected, update the disconnected-search note while keeping the preview/node-creation limitation clear. Ask for a hint if stuck, or tell the agent when your code is ready for review. Owner practice is pending; the agent must not solve the exercise unless explicitly asked for a worked solution.
