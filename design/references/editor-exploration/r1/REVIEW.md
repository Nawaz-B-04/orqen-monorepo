# Editor directions for shortlisting

All three directions are drafts. No design, visual identity, token set, font choice or implementation is approved. These are Stitch exports, not screenshots of our running application.

| Direction | Character | Proposed fonts | Current preview | Remote project |
|---|---|---|---|---|
| A — Precision Light | Cool white/graphite, cobalt actions; clear technical instrument | IBM Plex Sans / IBM Plex Mono | [Image](a/refined-screen.png) | [Stitch](https://stitch.withgoogle.com/projects/9267925195496049667) |
| B — Night Console | Ink/slate, teal actions; focused IDE workspace | Geist / Geist Mono | [Image](b/refined-screen.png) | [Stitch](https://stitch.withgoogle.com/projects/4956944633559099141) |
| C — Warm Workshop | Warm paper/charcoal, burnt orange; distinctive utility workspace | Instrument Sans / IBM Plex Mono | [Image](c/refined-screen.png) | [Stitch](https://stitch.withgoogle.com/projects/886042969484813592) |

Each directory preserves the original and refined screen PNG/HTML, generation/refinement prompts, feedback, intended-system.json, unapproved Stitch design-system markdown and manifest with file hashes. HTML is reference only; no scripts were executed or imported into apps/web.

## Proposed scale to refine after shortlisting

| Element | Requested standard |
|---|---|
| Body | 14px / 20px |
| Navigation/panel title | 13px / 20px |
| Helper/code | 12px / 16–18px |
| Workflow title | 16px / 24px, semibold |
| Node title | 14px / 20px, semibold |
| Input/secondary button | 36px high |
| Primary Run button | 40px high |
| Spacing | 4/8/12/16/24/32px |
| Controls/nodes | 6px / 10px radius |

These are requested values, not a guarantee that Stitch followed them. Original exports clipped/crowded nodes; one refinement per project produced the visible 2×2 graph with four readable nodes. Remote get_screen verified the returned refined screens. All six PNGs are valid 2560×2048 exports, which differs from the requested 1600×1000 target. Resolve actual target viewport/density in the shortlisted revision.

## Inspection findings and next corrections

- A: restrained technical hierarchy and clear selected node. Success indicators incorrectly reuse blue action styling; change to the intended semantic green if selected. The canvas tint is more lavender than the requested neutral gray.
- B: coherent dark surfaces and clear green success vs teal selection. The refinement introduced a selected-node glow despite the brief; remove it. This is a useful candidate for a focused developer workspace, not an approved preference.
- C: warm surfaces and stronger type treatment provide distinct character. Generated success badges use cyan rather than the specified forest green; correct the semantic palette if selected. The grid and warm borders can be quieter.
- Generated systems retain some 11px token definitions despite the 12px minimum request. Do not adopt them unchanged. Inspect actual component usage and enforce the chosen minimum in the final token contract.
- The exports still display a Mac shortcut despite the requested Ctrl+Enter change. Final implementation needs platform-aware shortcuts and usable focus/hover/disabled states.
- URL fields are clipped in the static previews; final design should provide deliberate scrolling/copying/expansion rather than accidental truncation.
- Requested palette pairs were calculated for body, muted text and primary-button text (all above 4.5:1); this does not certify the generated palettes, all UI states or non-text boundaries. Full accessibility, font licensing/loading and responsive behavior are not verified.

## Review request

Choose a preferred overall direction, then identify what you like/dislike about palette, typography, nodes, controls and density. We can combine elements, but the result must become a new coherent draft. Shortlisting is not implementation approval. After refinement, review empty/error/running states and responsive behavior, approve exact local references, then plan implementation through OpenSpec.

Stitch suggested further exploration of error states, inspector content, connector treatment and node density. These suggestions have not been accepted automatically.
