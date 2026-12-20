# Precision Workspace — owner-directed dark draft

Status: ready for visual review, not approved for implementation. This is a Stitch design export, not the rendered application.

[Open corrected preview](refined-screen.png) · [Stitch project](https://stitch.withgoogle.com/projects/1277230253246624414)

## Direction and typography

The owner requested IBM Plex Sans / IBM Plex Mono with graphite surfaces and mint accent, replacing the assistant's previous Geist suggestion for this exploration. A/light and B/dark were shortlisted previously; this draft develops a new explicit dark brief rather than approving either earlier export.

| Role | Family | Size / line height | Weight |
|---|---|---|---|
| Default UI | IBM Plex Sans | 13 / 20px | 400 |
| Secondary labels | IBM Plex Sans | 12 / 16px | 400 |
| Node titles | IBM Plex Sans | 13 / 20px | 500 |
| Panel headings | IBM Plex Sans | 13 / 20px | 600 |
| Technical values | IBM Plex Mono | 12–13 / 16–20px | 400–600 by role |

Requested colors: app #101112; canvas #131415; panels #171819; components #1C1D1F; main text #E8E9EB; secondary text #A1A5AB; accent #79D9B4. Proposed subtle border #2B2D30. Small outlined SVG icons, no font-icon dependency in the corrected export, no selected-node glow, restrained controls and 4px-based spacing.

## What was created and checked

- One private Stitch project, one initial screen and one correction pass.
- Downloaded original/corrected screenshots and inert HTML via Stitch download_file; retrieved the corrected screen using get_screen to confirm persistence.
- Inspected both screenshots and source. The first export had approximate theme colors and Material Symbols; the correction contains exact requested color values and 30 inline SVGs with 1.5px strokes, with no Material font import.
- Confirmed named typography tokens use 12px minimum, 13px default, 13px medium node titles and 13px semibold panel headings. A small 11px plus-sign glyph remains as an icon affordance, not a named text style.
- Confirmed Ctrl+Enter, four graph nodes, selected HTTP inspector, condition true/false ports, execution panel and status bar are represented. Output/logs/error tabs and collapse affordance are design samples; their behavior is not tested.
- PNG signatures/dimensions and artifact SHA-256 hashes recorded in manifest.json. Actual export is 2560×2048; requested logical target is 1440×900 with 1280px-width accommodation. Pixel export dimensions do not establish responsive conformance.

## Remaining review

Approve or refine this exact visual reference before token/component implementation. Review density at the eventual application viewport, connector-to-port alignment, status-vs-selection semantics, masked-header overflow, focus/hover/disabled/error states and collapsed execution behavior. Contrast, keyboard accessibility, font loading/licensing and responsive behavior still need implementation-time verification. The reference export contains Tailwind CDN and external font links; it was not executed or copied into the app. Our implementation must follow feature architecture and approved token contracts rather than importing generated source.

The original generated design-system markdown is retained as unapproved provenance. It can contain approximations and must not override requested-system.json or the corrected reference. No master token file, font package, icon package, Playwright dependency or screenshot baseline was installed/adopted.

Stitch suggested inspecting the Logs tab, selecting the condition inspector and exploring hover/error states. Those are possible next design refinements, not automatically accepted scope.

Learning exercise: compare requested-system.json, source-audit.json and the initial generated system to distinguish an owner's visual contract from generated defaults and inspected results.
