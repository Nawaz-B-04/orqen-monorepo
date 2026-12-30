# Node inspection — actual app verification, 2026-12-29

Implementation: uncommitted feature/canvas-ui, preserving the owner's prior work. Approved references: ../../states-1440x900.png and ../../approval.md, plus Precision Workspace r3's desktop arrangement. These are actual app captures, not approved screenshot baselines. Owner rendered review remains pending.

## Commands and environment

- Cached pnpm 12.30.1 shim: .npm-cache/_npx/1d56eb0d3ab3fd49/node_modules/.bin/pnpm.cmd, with --filter @orqen/web lint, typecheck and build: all exited 0. NEXT_TELEMETRY_DISABLED=1 for build.
- node .npm-cache/canvas-review/verify-fixtures.cjs: exit 0, four unique nodes, three valid edges and 51 matching CSS/JSON tokens.
- Production server: node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 3100, from apps/web.
- node .npm-cache/check-node-inspection.cjs: final exit 0, installed Chrome 159.0.8154.113 with isolated temporary profile and Node v24.16.0. Chrome execution was elevated because renderer processes had failed in the filesystem/process sandbox during reference preparation. Not Playwright; no new tool/dependency installation.
- Strict OpenSpec validation and diff whitespace checks are recorded in PROGRESS.md with final outcomes.

## Scenario evidence

audit.json records actual checks and captures at 1440x900, 1024x768 and 390x844. Pointer clicks selected/switched among all four nodes with matching title/type/full summary. Repeat selection kept the same node. Empty-pane click cleared details to guidance. Only one custom node view was marked inspected. Neither selection nor repeated selection changed node positions, text or edge paths.

Real Tab events reached named inspection buttons. Focus alone kept the empty inspector and neutral node border; the active node showed a 2px outer ring. Enter selected; Escape cleared while retaining focus; Space selected without page scrolling. Tab to another node preserved prior selection until activation. Arrow keys and Delete did not move/delete nodes. Accessibility-tree output contained all four button names. Custom aria-describedby links point to keyboard instructions and polite selection status. Actual screen-reader speech, touch and cross-browser behavior were not tested.

Dragging Fetch profile changed only its position and selected it. Its two adjacent SVG paths changed, and all three edge endpoints stayed within 12 screen pixels of their expected handle centers (allowing handle/arrow geometry). Node text/IDs and fixed topology stayed unchanged. A handle-to-handle drag attempt did not create/reconnect edges. Zoom/pan/fit, title search/clear and a description-only query preserved selection/moved positions and retained title-only matching. Reload restored initial positions/data and empty selection.

For boundary cases only, the isolated test page's current React state was dispatched through its fiber hooks: an unavailable selected ID rendered empty guidance with no stale border/details; a long unbroken summary remained complete, wrapped within the inspector and did not widen the page. No test hook/debug API was added to application code, no fixture file was changed, and reload discarded injected state. This temporary internal-state check is not a public interface contract.

At compact/narrow sizes, actual layout measurements confirmed library -> canvas -> output -> inspector order, no horizontal page overflow, fitted nodes inside the canvas and selected metadata reachable by vertical scrolling. Wheel input over the compact canvas scrolled the page. Existing stacked behavior was preserved; no mobile graph-editing claim is made. Browser local/session storage counts and IndexedDB database inventory were unchanged. Introduced code has no storage or request calls; inventory equality alone is not a universal storage-write audit. Zero external application HTTP requests, console errors and uncaught runtime exceptions were observed.

## Capture comparison and limitations

desktop-empty.png, desktop-selected.png, desktop-focus-only.png and desktop-selected-focused.png show the four approved state treatments; desktop-selected-moved.png shows movement. Compact/narrow empty and selected full-page captures preserve containment. The agent visually inspected the desktop empty/selected/combined-focus and narrow selected captures against the approved board/r3 intent: same panel/header hierarchy, existing fonts/tokens, mint selection border and separate outer focus ring. The app header follows natural content height (about 63px versus the board's 65px specimen minimum); the board is a state specimen, not a pixel-identical workspace target. No material new visual direction was introduced or self-approved.

The original r3 execution/configuration forms and later panel toggles remain staged out of this increment. The output is still honestly labeled a placeholder; there are no configuration inputs. Owner review may request changes; do not promote these captures to baselines without that review.

Initial helper attempts failed because scrollIntoView on individual nodes scrolled nested containers before clicking. The helper now scrolls the containing canvas only. Those failures and added diagnostics were test-helper corrections, not application fixes. The successful run completed the same intended scenarios. The isolated verification browser was closed afterward. The local production preview is left available for owner review.
