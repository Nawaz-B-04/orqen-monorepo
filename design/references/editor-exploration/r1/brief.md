# Editor design exploration — round 1

Status: draft candidates only. Owner authorized generation of a few directions for shortlisting; no design, token, font or implementation is approved.

## Scope
Explore three coherent desktop editor directions, not marketing pages. Compare the same workflow and data so palette, typography, density, alignment and component treatment can be judged fairly. No application code, new dependencies, live API execution, email delivery or Playwright baseline changes.

## Common content and composition
1600×1000 target. Toolbar 60px; node library 208px; inspector 336px; run panel 224px; remaining space is the graph canvas. Customer profile check: Manual trigger → Login request → Fetch profile (selected) → Pick fields. Synthetic results and redacted reference placeholders only. Local draft, Run, Export, node search, configuration form, zoom/fit and latest-run JSON. Notifications is a proposed future workflow setting, not an email action node or implemented delivery claim.

## Proposed component scale
4px spacing base; 4/8/12/16/24/32 increments. Body 14/20px; navigation and panel title 13/20px; helper 12/16px; workflow title 16/24px; node title 14/20px; code 12/18px. Controls 36px high, primary Run 40px, icon visuals 32px with usable hit areas. Control radius 6px; nodes 10px; 1px separators. No typography below 12px. Focus, hover, keyboard behavior and responsive layouts will need separate refinement after shortlisting.

## Proposed directions
| ID | Direction | Palette | Typography |
|---|---|---|---|
| A | Precision Light | Near-white, graphite, cobalt action | IBM Plex Sans + IBM Plex Mono |
| B | Night Console | Ink/slate surfaces, restrained teal action | Geist Sans + Geist Mono |
| C | Warm Workshop | Warm paper, charcoal, burnt-orange action | Instrument Sans + IBM Plex Mono |

All choices above are exploratory. Evaluate text contrast, status/selection distinction, canvas readability, panel density, form consistency and visual personality. Avoid gradients, glow, oversized typography, excessive pills, unnecessary decoration and generic dashboard patterns.

## Review criteria
Shortlist layout, color and typography separately if needed. We can combine selected qualities in a later draft, but that combination needs its own coherent reference and owner approval. Generation requests specify exact values; exported HTML must be inspected to distinguish actual output from requested intent. Font availability/licensing, accessibility, responsive behavior and implementation details remain unverified.
