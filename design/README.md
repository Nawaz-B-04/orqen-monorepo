# Design reference records

This directory contains process documentation, historical drafts and the approved Precision Workspace r3 desktop reference. See ../DESIGN.md and references/precision-workspace/r3/approval.md for current authority. tokens.json records the initial r3 runtime mapping. Actual application captures under verification are separate review evidence; no rendered regression baseline has been approved. See ../docs/DESIGN-WORKFLOW.md for integration research and policy.

## Layout when references exist

```text
design/
  references/<capability>/<revision>/
    brief.md
    feedback.md
    manifest.json
    approval.md
    screens/<state>-<viewport>.png
    source/                         # Optional inert HTML and sanitized assets
    verification/                   # Selected actual screenshots and comparison notes
  tokens.json                       # Only after token format and values are approved
```

These paths are conventions, not files already generated. Routine test results remain in ignored test output directories; preserve only useful sanitized review evidence.

## Required manifest information

- Stable local reference ID, revision and status: draft, approved or superseded.
- Source tool, remote project/screen/Canvas IDs and source link; endpoint/API version where known.
- Retrieval date, local file paths and hashes; actual export dimensions.
- Route, UI state, target viewport, theme and representative synthetic data.
- Required interaction/responsive notes and gaps not shown in a static design.
- Approved token/design-system revision, if any.
- Superseded reference ID, if any.

Never put API keys, bearer tokens or credential-bearing download links in the manifest. Store actual approved files locally; remote URLs alone are insufficient.

## Approval record

Record the exact local reference revision/hashes, approving owner, approval date, scope (direction, implementation or rendered baseline), evidence of explicit approval, exclusions and accepted deviations. Chat approval can be summarized faithfully with its date; never fabricate a conversation ID or treat silence as approval. Keep design approval and rendered-baseline approval distinguishable. Material edits create a draft revision and need renewed approval; retain the prior approved version.

## Verification record

Link actual screenshot, approved reference, route/state/viewport, implementation commit or worktree status, capture environment, comparison method, findings and disposition. A screenshot captured from the app is not a Stitch reference, and neither becomes approved merely by saving it here.
