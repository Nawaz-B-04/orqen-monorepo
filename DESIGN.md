# Design context

Status: Precision Workspace r3 is the owner-approved desktop design reference. Implementation planning and rendered application approval are separate.

The current frontend is a runnable foundation. Its dark/green palette, typography and layout are provisional; do not infer approval from existing CSS or screenshots.

## Working policy

Follow AGENTS.md and docs/DESIGN-WORKFLOW.md. Significant UI changes require an explicit owner-approved local reference set before implementation. Preserve approvals, revisions, states and viewport information according to design/README.md. A design preference is not final implementation approval.

## Approved identity and references

See [r3 approval](design/references/precision-workspace/r3/approval.md) for the exact approved screenshot, source hashes and scope. The approved reference establishes the graphite/mint desktop direction, IBM Plex typography, compact proportions and small Orqen symbol. Runtime token/component contracts are proposed in openspec/changes/build-editor-workspace-shell/design.md; dependency choices, compact-window behavior, light mode and regression baselines are not approved by reference approval alone.

## Draft exploration

The owner authorized three editor directions for shortlisting: Precision Light, Night Console and Warm Workshop. See design/references/editor-exploration/r1/brief.md and its candidate folders. These contain draft screenshots, inert source exports, prompts, proposed systems and provenance. Generation or shortlisting does not approve a design for implementation.

The owner shortlisted A for light mode and B for dark mode, then supplied a new explicit Precision Workspace dark brief: IBM Plex Sans + IBM Plex Mono, 13px default interface, 12px secondary labels, graphite surfaces and #79D9B4 accent. This replaces the assistant's intervening Geist suggestion for this exploration. See design/references/precision-workspace/r1. The requested direction is clear; generated references and implementation still require review. Light-mode adaptation is not part of this new generation.

The previous refinement is design/references/precision-workspace/r2/REVIEW.md: stronger panel separation, #18191B panels, #202224 nodes, #121314 inputs, #303236 borders, 224px nodes, grouped 32px inspector controls and five execution tabs. Its local preview is exactly 1440×900. It remains an unapproved prior reference; r1 and the earlier directions are also preserved.

Current approved reference: design/references/precision-workspace/r3/REVIEW.md supersedes r2. It preserves layout while refining flat library rows, category icon colors, separate success color, local 24px SVG grid, unified request bar, bounded header inputs, connections and a small Orqen symbol. The verified 1440×900 reference is synchronized to Stitch. Approval is recorded locally; application implementation and rendered regression baselines remain pending. Earlier revisions remain preserved.

## Design-system implementation

No canonical token file or component system has been adopted. After approval, map semantic tokens and component standards into our own frontend architecture. Generated Stitch code is reference material, not an architecture authority.

## Agent handoff

Read the relevant OpenSpec change and inspect actual code. If significant UI work has no approved reference, prepare/review the design first. If Stitch is unavailable, approved local references remain usable; report missing information instead of inventing it. Never mark a design, deviation or screenshot baseline approved on the owner's behalf.
