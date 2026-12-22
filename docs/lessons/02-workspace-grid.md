# Slice 2: the editor workspace layout

We are in Phase 1, building Orqen's editor feature. The visible goal is the workspace frame: header, node library, canvas, inspector, execution output and status. The welcome page is replaced. Regions contain labeled placeholders; nodes, request configuration, execution and panel interactions are later increments. The owner approved stacking all regions below 1200px for this intermediate step. No new packages are needed.

## File and data flow

app/page.tsx -> EditorContainer -> EditorWorkspace. EditorWorkspace composes WorkspaceHeader/WorkflowTitle, four WorkspacePlaceholder regions and WorkspaceStatusBar. Static props provide labels and descriptions; no API, hook, store, credentials or persistence is involved. They remain server components. The temporary EditorWelcome component and its unused global styles are removed; WorkflowTitle is retained and reused.

## Why Grid here?

Flexbox is useful for a row such as our toolbar. The workspace needs coordinated rows and columns: library on the left, canvas above output in the middle, inspector on the right. CSS Grid expresses that relationship directly. Absolute positioning would tie each part to viewport assumptions; nested Flexbox can work but makes the shared row/column relationship less direct.

The outer Grid has header / workspace / status rows. At desktop, its height is the current viewport (100dvh), the header takes its actual height, and the status uses 24px. The middle Grid has three columns and two rows:

```text
192px library | minmax(0, 1fr) middle | 320px inspector
             | canvas               |
             | 220px output         |
```

The side regions span both rows. At 1440x900, the middle column is 1440 - 192 - 320 = 928px wide. Header 76px + status 24px leaves an 800px workspace; output 220px leaves a 580px canvas. Those measurements match r3. Tailwind's workspace: prefix activates this arrangement at 1200px. Below that, regions stack in document order and the page scrolls vertically. This staged compact layout keeps all regions reachable before panel-switching state exists.

## Shrinking and scrolling

1fr distributes remaining space but can retain an automatic minimum influenced by content. minmax(0, 1fr) explicitly allows the track to shrink. min-w-0/min-h-0 allow the region itself to shrink. overflow-auto keeps wide/tall technical content inside that region. These safeguards work together; 1fr alone does not always cause overflow.

The browser stress check appended a temporary long preformatted line and many output lines. Output scrolled locally while the inspector remained in view. Replacing minmax with 1fr and changing min-width alone still stayed contained because overflow-auto remained a guard. Removing local overflow containment too reproduced an inspector pushed off-screen. Restoring the normal styles recovered the layout. This was temporary browser instrumentation, not saved application state.

The 24px dotted canvas uses a small local SVG tile following r3. This is static background styling, not graph rendering. Fonts and approved colors reuse the existing token system. Five dimensional tokens were added to the matching CSS/JSON contract; the total is now 49. Source classes remain explicit Tailwind strings.

## What was checked

Lint, strict typecheck and production build passed. Token/theme-reference and class-merging checks passed. Installed-Chrome inspection covered 1440x900, 1024x768 and 390x844: desktop geometry, stacked compact reachability, no horizontal page overflow, local scrolling, visible keyboard focus, local fonts and no external app requests. Captures and limits are recorded under design/references/precision-workspace/r3/verification/layout-preview-2026-12-22. Playwright remains deferred; these are not Playwright results or approved screenshot baselines. Future graph/panel behavior is unverified and unimplemented.

## Your checkpoint

Predict first: if output height changes from 220px to 280px at the same desktop viewport, which region loses the extra 60px? To explore, temporarily override --height-execution in browser DevTools, observe the Grid, then reload to restore the current app values. No repository/design-token change is needed for this experiment.

Status placement was part of the owner-approved agent-built layout. The owner's earlier identification of the title call site was recorded; this layout exercise has not been attempted or assessed. Stop here for review before adding preview nodes or interactive panels.
