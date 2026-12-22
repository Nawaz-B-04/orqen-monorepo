# Slice 1: tokens, fonts and header composition

Phase 1, on feat/build-editor-workspace-shell. The header/Button have been migrated to Tailwind with an adapted shadcn Button. This is the current worked example, not the complete editor. The owner reports familiarity with props/state; introduced concepts are semantic tokens, local fonts, utilities, typed variants and content slots. Owner practice is pending.

The earlier CSS Module example/captures remain historical evidence in progress/reference records. The current header and Button use Tailwind classes; their unused CSS Modules were removed. We adopt shadcn source selectively and maintain the resulting code. See ../THIRD-PARTY.md for the Button's source, license and deliberate adaptations.

## Problem, solution and trade-offs

Repeated hex values work for one component but drift as the app grows. Semantic tokens name purposes, such as --color-text-secondary. Scale tokens such as --space-3 identify a 12px step. styles/tokens.css holds browser values and design/tokens.json preserves the portable contract; both are checked for agreement. app/globals.css maps roles through Tailwind's @theme inline, for example --color-panel: var(--color-background-panel) gives us bg-panel. This keeps our approved design while using utilities. No token generator is needed for the current small system.

Utilities still mean ordinary CSS: flex means display:flex, items-center means align-items:center, and gap-2 means 8px because our spacing base is 4px. text-label is our custom 12px/16px typography, rather than an assumed default text-sm. compact: classes apply at the existing max-width:700px breakpoint. CSS Modules are a valid alternative, but the owner selected Tailwind to align with their other project and reuse component patterns. Long utility strings and resets are trade-offs; shared components and semantic values limit drift.

Fonts change glyph widths, wrapping and perceived weight. The root layout imports locally packaged IBM Plex Sans 400/500/600 and Mono 400/500, using Latin normal assets for the current English UI. Next bundles the referenced files and serves them from our app; there is no Google Fonts runtime request. Google-hosted fonts are an alternative with an additional network dependency. Additional scripts or italic text need deliberate font asset selection. Other execution-state colors and light mode are not selected in this slice.

## Trace the code

1. app/layout.tsx loads the five font stylesheets, tokens and global body defaults.
2. app/page.tsx renders EditorContainer, which now passes projectName to EditorWorkspace (the later layout increment replaced EditorWelcome).
3. EditorWorkspace composes WorkspaceHeader, passing WorkflowTitle as children and preview status content through status. Both accept ReactNode: text, an element or a composed component can fill a slot.
4. WorkspaceHeader arranges the same regions with Tailwind classes. Shared class groups describe the two rows and secondary text; cn combines those groups with region-specific classes.
5. lib/utils.ts uses clsx for conditional class inputs and tailwind-merge for supported utility conflicts. It registers custom typography/spacing/radius names: text-label must remain a font-size class alongside text-foreground, a color class. These helpers do not enforce every CSS or accessibility rule.
6. Button adapts the native branch of the reviewed shadcn source. CVA maps primary/secondary variants to class groups and VariantProps derives their allowed TypeScript values. ComponentPropsWithoutRef<"button"> retains native props; defaults remain type="button" and variant="secondary". Rest/spread forwards children, disabled and ARIA props to the real button. No unused Slot/Radix dependency, size collection or default visual theme was added.
7. OrqenMark is a decorative SVG next to readable brand text; aria-hidden prevents a duplicated accessible name. Everything remains a server component: this slice has no state, browser API or event handler requiring a client boundary.

Run/Export are disabled native buttons with a visible explanation and aria-describedby. They cannot execute/export workflows. Workflows in the breadcrumb is currently context text, not a fake navigation link. Undo/redo, notifications and their icon dependency come later. No keyboard shortcut is advertised for an unavailable action. A skip link targets the existing main region.

## Failure investigation

If the header looks wider or wraps unexpectedly, inspect computed font-family and document.fonts first. A missing import can silently fall back to Arial while TypeScript still passes. Then inspect the loaded network font assets and their HTTP status before changing padding to compensate. If a token typo is present, inspect computed styles and the CSS variable definition; changing a repeated local hex value can hide the real problem. Browser checks must distinguish an actual app screenshot from a design reference.

Tailwind preflight resets browser defaults, including heading weights and paragraph margins. The initial migration explicitly preserved the starter's defaults; the later layout step removed that starter and its unused styles. Current region headings specify their own typography. If a class is present in JSX but styling is absent, check its generated CSS, static source detection and theme mapping before adding inline overrides. Avoid constructing partial utility names from props; use complete literal class choices as CVA does. If custom text sizing disappears after cn, inspect merge configuration rather than changing the approved font size.

## Delegated title worked example

After asking for clearer product context, the owner requested “now do the task”. The agent implemented the title-only step as a worked example, not owner practice. We are building the editor header: the visible workflow name is one part of it, before the canvas/panel layout is introduced.

features/editor/components/workflow-title.tsx defines a title: string prop and renders it inside a span. Its original caller was EditorWelcome; EditorWorkspace now reuses it with title="Customer profile check" through WorkspaceHeader's children slot. The surrounding header div supplies text-workflow/font-medium, so no new CSS, extra classes, state or client boundary are needed. The value is a static specimen; workflow naming/editing/saving is not implemented. Status still uses a preview span.

Read the two files together: the caller supplies the text, the small component renders it, and the header owns its placement/typography. Changing the title prop changes the displayed name without changing the component. The title step passed lint/typecheck; no fresh screenshot or browser check was run for this small approved-text substitution. Earlier header dimensions/containment checks remain historical evidence. Owner understanding, the adjacent status step and Grid work are still pending.

## Verification scope

The migration passed lint, strict typecheck, production build, the 44-token/theme-reference check and focused class-merging assertions. Installed-Chrome captures at 1440x900, 1024x768 and 390x844 confirmed matching header heights (76/76/125px), 14px title, 32px controls with 12px type/4px corners, local fonts, keyboard-visible skip link, long-title containment and no external app requests. See r3/verification/tailwind-header-2026-12-22 for evidence and limits. The owner deferred Playwright; none is installed and no screenshot baseline or full-editor correctness is claimed.
