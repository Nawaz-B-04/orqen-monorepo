# Unapproved Stitch-generated design system

Generated metadata; not canonical tokens. Review conflicts with intended-system.json before implementation.

---
name: Orqen
colors:
  surface: '#f9f9ff'
  surface-dim: '#d1daee'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f0f3ff'
  surface-container: '#e7eeff'
  surface-container-high: '#dfe8fc'
  surface-container-highest: '#dae3f6'
  on-surface: '#131c2a'
  on-surface-variant: '#434654'
  inverse-surface: '#28313f'
  inverse-on-surface: '#ebf1ff'
  outline: '#747686'
  outline-variant: '#c4c5d7'
  surface-tint: '#2452d6'
  primary: '#003cba'
  on-primary: '#ffffff'
  primary-container: '#2855d9'
  on-primary-container: '#d5dbff'
  inverse-primary: '#b7c4ff'
  secondary: '#4e5c91'
  on-secondary: '#ffffff'
  secondary-container: '#b3c1fd'
  on-secondary-container: '#404e82'
  tertiary: '#832d00'
  on-tertiary: '#ffffff'
  tertiary-container: '#ab3d00'
  on-tertiary-container: '#ffd4c4'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dce1ff'
  primary-fixed-dim: '#b7c4ff'
  on-primary-fixed: '#001551'
  on-primary-fixed-variant: '#0039b3'
  secondary-fixed: '#dce1ff'
  secondary-fixed-dim: '#b7c4ff'
  on-secondary-fixed: '#05174a'
  on-secondary-fixed-variant: '#364478'
  tertiary-fixed: '#ffdbce'
  tertiary-fixed-dim: '#ffb599'
  on-tertiary-fixed: '#370e00'
  on-tertiary-fixed-variant: '#7f2b00'
  background: '#f9f9ff'
  on-background: '#131c2a'
  surface-variant: '#dae3f6'
typography:
  headline-lg:
    fontFamily: IBM Plex Sans
    fontSize: 36px
    fontWeight: '600'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: IBM Plex Sans
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: IBM Plex Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: IBM Plex Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: -0.005em
  title-md:
    fontFamily: IBM Plex Sans
    fontSize: 15px
    fontWeight: '600'
    lineHeight: 20px
  title-sm:
    fontFamily: IBM Plex Sans
    fontSize: 13px
    fontWeight: '600'
    lineHeight: 18px
  body-lg:
    fontFamily: IBM Plex Sans
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 22px
  body-md:
    fontFamily: IBM Plex Sans
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: IBM Plex Sans
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  label-md:
    fontFamily: IBM Plex Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: IBM Plex Mono
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.02em
  code-md:
    fontFamily: IBM Plex Mono
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
  code-sm:
    fontFamily: IBM Plex Mono
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1rem
  margin: 1.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 0.75rem
  space-lg: 1rem
  space-xl: 1.5rem
  space-2xl: 2rem
---

## Brand & Style

This design system supports **Orqen**, a browser-native visual API workflow builder designed for backend engineers, API integrators, and technical product teams. The interface must feel precise, calm, and dependable—evoking the clarity of architectural drafting and technical instrumentation.

The visual language is rooted in **Architectural Minimalism**:
- **Flat, joined panels:** Workspaces are composed of crisp, edge-to-edge panels separated by 1px hairline rules rather than floating cards or layered shadows.
- **Zero ornament:** No gradients, no ambient glow, and no heavy drop shadows. Hierarchy is established through surface contrast, typographic weight, and disciplined spacing.
- **High-density clarity:** Every pixel serves a functional purpose, allowing complex node graphs, request payloads, and execution logs to remain scannable without visual fatigue.

## Colors

The palette is built on a cool, high-contrast light canvas that minimizes eye strain during extended debugging and workflow authoring sessions.

- **Canvas & Surfaces:**
  - **Workspace Canvas (`#F6F7F9`):** Cool near-white background for the node graph and outer application frame.
  - **Panel Surface (`#FFFFFF`):** Pure white for inspector sidebars, node bodies, modals, and toolbar surfaces.
  - **Hairline Borders (`#DDE2E8`):** 1px structural dividers, panel seams, and default node outlines.
- **Typography:**
  - **Primary Text (`#18212F`):** Strong graphite for headings, node titles, and primary data values.
  - **Secondary Text (`#596575`):** Muted slate for field labels, timestamps, and helper copy.
- **Interactive Accent:**
  - **Restrained Cobalt (`#2855D9`):** Reserved exclusively for the primary **Run** action, active tab indicators, and selected node outlines.
- **Semantic Status:**
  - **Success (`#18734A`):** 2xx HTTP responses, passed assertions, and completed workflow runs.
  - **Warning (`#946200`):** 3xx/4xx responses, deprecated endpoints, and non-blocking validation alerts.
  - **Error (`#BE363B`):** 5xx responses, failed assertions, and broken node connections.

## Typography

The type system pairs **IBM Plex Sans** for all interface chrome, navigation, and prose with **IBM Plex Mono** for technical data: JSON payloads, endpoint URLs, HTTP method chips, and execution timing.

- **Interface Hierarchy:** Use `title-md` and `title-sm` for panel headers and node titles. Keep body copy compact (`body-md` at 13px) to maximize visible workspace area.
- **Technical Data:** Always render URLs, JSON keys/values, headers, and millisecond timings in `IBM Plex Mono` (`code-md`, `code-sm`, or `label-sm`) so tabular numbers and punctuation align cleanly.

## Layout & Spacing

The workspace uses a **fluid grid** anchored to a strict **4px spacing scale** (`4px`, `8px`, `12px`, `16px`, `24px`, `32px`).

- **Workspace Structure:** A full-viewport, multi-pane layout consisting of a top command bar, a collapsible left workflow/resource tree, a central infinite canvas (`#F6F7F9`), and a right-hand configuration/response inspector (`#FFFFFF`).
- **Spacing Rhythm:**
  - `4px` (`space-xs`): Tight inline gaps between icons and labels, or stacked key-value pairs.
  - `8px` (`space-sm`): Standard gap between form controls, method chips, and toolbar buttons.
  - `12px` (`space-md`): Internal padding for compact list rows and node headers.
  - `16px` (`space-lg` / `gutter`): Standard panel padding and grid gutters.
  - `24px` (`space-xl` / `margin`): Section breaks within inspector drawers and outer canvas margins.
  - `32px` (`space-2xl`): Major layout separations in settings or empty-state views.
- **Responsive Adaptation:**
  - **Desktop (>= 1024px):** Side-by-side joined panels with 1px `#DDE2E8` vertical dividers.
  - **Tablet (768px – 1023px):** Left sidebar collapses into a toggleable drawer; inspector docks to the bottom or overlays.
  - **Mobile (< 768px):** Single-pane view with a bottom-sheet inspector and simplified node controls.

## Elevation & Depth

This design system rejects drop shadows, blurs, and gradients in favor of **flat joined panels** and **low-contrast hairline outlines**.

- **Structural Separation:** Adjacent panels (`#FFFFFF` against `#F6F7F9`, or `#FFFFFF` against `#FFFFFF`) are separated strictly by `1px solid #DDE2E8` ruled borders.
- **Section Separators:** Within inspector panels and nodes, group related fields using horizontal `1px solid #DDE2E8` rules rather than nested background boxes.
- **Selection & Focus:** Active or selected workflow nodes are highlighted with a crisp `1.5px` or `2px` solid `#2855D9` outline—never a blurred glow.

## Shapes

Corner radii are restrained and architectural, differentiating interactive controls from workflow containers:

- **Controls (`6px`):** Buttons, text inputs, dropdowns, and method chips use a `6px` border radius for a crisp, tactile-free technical feel.
- **Workflow Nodes (`10px`):** Canvas nodes use a `10px` border radius to softly distinguish them as self-contained execution units on the `#F6F7F9` grid.
- **Joined Panels (`0px`):** Full-height sidebars, toolbars, and docked inspectors remain sharp (`0px`) where they meet viewport edges or adjacent panels.

## Components

- **Buttons:**
  - **Primary (Run):** Solid `#2855D9` fill, `#FFFFFF` text, `6px` radius, `IBM Plex Sans` `title-sm`. Reserved for executing workflows or committing primary actions.
  - **Secondary / Ghost:** `#FFFFFF` fill with `1px solid #DDE2E8` border, `#18212F` text, `6px` radius. Hover shifts background to `#F6F7F9`.
- **Chips (HTTP Methods & Status):**
  - Rendered in `IBM Plex Mono` (`label-sm`), uppercase, `6px` radius, `4px 8px` padding.
  - Semantic status chips use subtle tinted borders or text in `#18734A` (Success), `#946200` (Warning), and `#BE363B` (Error) on `#FFFFFF` or `#F6F7F9` surfaces.
- **Workflow Nodes (Cards):**
  - `#FFFFFF` background, `10px` radius, `1px solid #DDE2E8` border (or `2px solid #2855D9` when selected).
  - Divided internally by a `1px solid #DDE2E8` horizontal rule separating the node header (method chip + title) from the endpoint URL and timing metadata.
- **Input Fields:**
  - `#FFFFFF` background, `1px solid #DDE2E8` border, `6px` radius, `8px 12px` padding. Focus state transitions border to `#2855D9` with no outer glow.
  - URL and JSON inputs use `IBM Plex Mono` (`code-md`).
- **Lists & Trees:**
  - Flat rows with `12px` vertical padding, `1px solid #DDE2E8` bottom dividers where appropriate, and `#F6F7F9` hover states.
- **Checkboxes & Radio Buttons:**
  - `1px solid #DDE2E8` border, `#FFFFFF` fill. Checked state uses `#2855D9` fill with a crisp `#FFFFFF` checkmark or inner dot. Checkboxes use a `4px` radius.