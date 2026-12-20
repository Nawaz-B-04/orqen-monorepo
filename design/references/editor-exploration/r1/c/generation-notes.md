# Stitch generation feedback

I've designed the **Orqen — Customer profile check** desktop workflow editor screen (`1600×1000`) in the warm editorial utility workspace direction.

### Key Design Decisions
- **Warm Editorial Utility Palette**: Paper canvas (`#F5F2EB`) with a subtle dot grid, soft-white panels (`#FFFEFA`), 1px warm stone borders (`#DCD6CA`), charcoal text (`#292820`), and muted olive-gray secondary labels (`#66665A`). Burnt orange (`#AA4428`) is reserved strictly for the primary **Run workflow** action and the selected **Fetch profile** node outline, keeping semantic status colors (`#3C704F` success) clearly distinct.
- **Typography & Spacing**: **Instrument Sans** for interface controls and **IBM Plex Mono** for URLs, headers, and JSON output, aligned to a 4px spacing scale with 6px control radii and 10px flat node card radii.
- **Workspace Architecture**:
  - **60px Top Toolbar**: Orqen wordmark, **Customer profile check** title, **Local draft** indicator, undo/redo, planned notification bell affordance, **Export**, and **Run workflow** (`⌘↵`).
  - **208px Left Node Library**: Search input and grouped core nodes (*Manual trigger*, *HTTP request*, *Condition*, *Transform*, *Delay*) with consistent outline icons and descriptors.
  - **Central Canvas**: 4 connected nodes (*Manual trigger* → *Login request* → *Fetch profile* [selected] → *Pick fields*) with status checkmarks, timings, port handles, and bottom zoom (`100%`) / fit controls.
  - **336px Right Inspector**: Configured for **Fetch profile** (`GET https://api.example.com/profile`), active **Headers** tab with redacted `Authorization` token, and `10000ms` timeout with helper text.
  - **224px Bottom Run Panel**: **Latest run** (`Success`, `4 steps / 842ms`), **Output** tab, compact step list, and aligned monospace JSON (`{"id":42,"name":"Alex Morgan","active":true}`).

## Suggested next explorations (not accepted)

- Refine node card spacing or port handles
- Show an error state on the Fetch profile step
- Explore a dark-mode variant of Orqen
