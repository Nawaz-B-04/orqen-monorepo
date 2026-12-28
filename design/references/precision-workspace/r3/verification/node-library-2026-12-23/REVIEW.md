# Searchable node library — actual application evidence

Status: agent-inspected; owner rendered review pending. These captures are not approved regression baselines. Standing Playwright deferral retained; no Playwright result is claimed.

- Reference: ../../desktop-1440x900.png and ../../approval.md. Approved image SHA-256 was checked and remains 792044014dab7f521d1c8fb14cb0821a7b522e3dc6f4cf38aa8da4fd5e1b9bf0.
- Scope: owner-approved flat library rows, category colors/icons, search and empty state. Rows are list content, not graph instances or add/drag controls.
- Route/state: http://127.0.0.1:3100/; library interactive, other editor regions still placeholders. Owner title Workflow Project 1 preserved.
- Source: uncommitted increment on feat/build-editor-workspace-shell, base 6d7d44b. No commit/push implied.
- Environment: installed Chrome 159.0.8154.58 on Windows, Node v24.16.0, production build, isolated temporary Node/CDP helper, scale 1. Browser closed after capture.

Files: desktop-1440x900.png; desktop-filtered-http-1440x900.png; desktop-no-results-1440x900.png; compact-1024x768-fullpage.png (1024x1296 image from 1024x768 viewport); narrow-390x844-fullpage.png (390x1345 image from 390x844 viewport); capture-audit.json. Desktop default/filter/empty and narrow images were visually inspected against r3 library intent. Compact states use approved stacking, not a new mobile graph design.

Passed eight cases at each viewport: padded uppercase HTTP title match, branch description match, utilities category match, uppercase TRANSFORM, whitespace-only query, unmatched text, literal [.*], and clearing. Reload after active search restored all five rows. Keyboard Tab reached the labeled search field with a visible outline. The browser accessibility tree exposed status/live=polite semantics; actual screen-reader speech was not tested. Result count matched rendered results.

Desktop library remains 192x800px. Input is 32px with 12px label text. All five resting rows measured zero border, no drag attribute, no tab stop/add button, and approved category icon colors. Filtering caused zero requests and did not change canvas/inspector/output DOM. No external application requests or uncaught runtime exceptions occurred. Existing workflow actions remain disabled.

Expected preview adaptations: a visible library limitation note replaces fake add/drag affordances; no slash shortcut, selected graph state or drag grips are advertised. Category hues use explicit Phosphor modules; a shared native shadcn Input adaptation uses Orqen tokens. Compact library height is 448px so header/search remain usable and results scroll independently. A full-page capture does not reveal internally scrolled-off rows (Delay may be below the compact results fold); scrolling was verified in both compact viewports. Other regions retain their prior stacked heights and placeholders. No graph/configuration/execution or full-reference conformance is claimed.
