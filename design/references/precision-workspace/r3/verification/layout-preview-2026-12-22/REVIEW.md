# Layout-only workspace — actual application evidence

Status: agent-inspected; owner rendered review pending. These files are not approved screenshot regression baselines.

- Approved design: ../../desktop-1440x900.png and ../../approval.md; original reference unchanged. Screenshot SHA-256 checked before work: 792044014dab7f521d1c8fb14cb0821a7b522e3dc6f4cf38aa8da4fd5e1b9bf0.
- Owner scope: layout-only placeholder regions, explicitly approved vertical stacking below 1200px before panel toggles. No new mobile mockups or dependencies. Existing no-Playwright-install preference retained; no Playwright evidence is claimed.
- Route/state: http://127.0.0.1:3100/, guest layout preview, disabled actions, no graph/configuration/output specimens.
- Source: uncommitted increment on feat/build-editor-workspace-shell, base commit 6888b67. Includes the earlier uncommitted delegated title step; no commit/push is implied.
- Environment: Windows, Node v24.16.0, installed Chrome 159.0.8154.58, device scale 1, production build, isolated temporary Node/CDP capture helper. Browser closed after capture.
- Captures: desktop-1440x900.png is 1440x900. compact-1024x768-fullpage.png uses a 1024x768 viewport and a 1024x1024 full-page capture. narrow-390x844-fullpage.png uses a 390x844 viewport and a 390x1073 full-page capture. Full-page images show all stacked regions without changing the viewport used for responsive layout.

Compared all three actual images visually with r3's region structure, typography and surfaces. Desktop geometry measured: header 76px; main columns 192/928/320px; canvas 928x580px; output 928x220px; full-height side regions 800px; status 24px at y=876. Desktop body fits 1440x900 without page scrolling. Canvas is flat #131415 with a local 24px SVG tile; panels use #18191B. No pixel-perfect/full-editor conformance claim.

Compact/narrow regions stack library, canvas, output, inspector, followed by status, with heights 176/320/220/208px. Each region is reachable by vertical scrolling. No horizontal page overflow was observed. The page uses a normal vertical scrollbar at compact widths; region widths are consequently 1009px/375px in the two compact viewports. Focused scroll regions and the keyboard skip link have visible outlines. Synthetic long output scrolled horizontally and vertically inside its region at all sizes; no external app requests occurred, and all selected font families loaded locally.

A controlled failure demonstration initially remained contained when the Grid track/min-width changed, because overflow-auto still protected the layout. The corrected probe temporarily removed local overflow containment too, reproducing an inspector outside the viewport. It then restored all styles and removed the temporary content before capture. This was a refinement to a negative verification probe, not an application failure or persisted data change. Final capture-audit.json records the successful checks.

Expected staged differences from r3: all main content is clearly labeled layout placeholders, with no library rows, connected nodes, inspector form, JSON output, execution status/counts or panel toggles. Header actions remain disabled with an explanation. Compact stacking is specifically owner-approved for this intermediate step; final compact switching remains pending. Captures do not approve these images as baselines, demonstrate graph functionality or finish pending panel/keyboard scenarios.
