I've designed the **Orqen — Customer profile check** desktop workflow editor following your Precision Workspace specification:

- **Visual Foundations**: Neutral graphite dark palette (`#101112` app, `#131415` canvas, `#171819` panels, `#1C1D1F` surfaces, `#2B2D30` 1px borders) with crisp mint (`#79D9B4`) for primary actions and selection, paired with IBM Plex Sans and IBM Plex Mono.
- **Compact Two-Tier Header**: Quiet `Orqen / Workflows / Customer profile check` navigation above a 40px workflow toolbar featuring `Local draft`, Undo/Redo, Notifications, `Export`, and the `Run workflow (Ctrl+Enter)` button.
- **Node Library & Serpentine Canvas**: 192px searchable left library with collapsible categories (`Triggers`, `Requests`, `Logic`, `Data`, `Utilities`) and a central dotted-grid canvas displaying the 2×2 serpentine graph (`Manual trigger` → `Fetch profile` [selected] → `Pick fields` → `Is active?` with `true`/`false` ports) connected by clean elbow edges.
- **Inspector & Execution Panel**: 304px right inspector for `Fetch profile` with `GET` method, full-width mono URL, `Headers` tab (`Authorization` / masked `Bearer` token), `10000ms` timeout, `Follow redirects` off, and CORS helper note; plus an expanded bottom execution panel showing step timings and line-numbered JSON output above the 24px status bar.

Suggested next exploration (not accepted): Show the Logs tab in the execution panel

Suggested next exploration (not accepted): Select the Is active? condition node in the inspector

Suggested next exploration (not accepted): Add a subtle hover state or error state variant
