# Unapproved Stitch-generated design system

Generated metadata; not canonical tokens. Review conflicts with intended-system.json before implementation.

---
name: Orqen
colors:
  surface: '#101419'
  surface-dim: '#101419'
  surface-bright: '#36393f'
  surface-container-lowest: '#0a0f13'
  surface-container-low: '#181c21'
  surface-container: '#1c2025'
  surface-container-high: '#262a30'
  surface-container-highest: '#31353b'
  on-surface: '#e0e2ea'
  on-surface-variant: '#bcc9c5'
  inverse-surface: '#e0e2ea'
  inverse-on-surface: '#2d3136'
  outline: '#869390'
  outline-variant: '#3d4946'
  surface-tint: '#68d9c7'
  primary: '#73e3d0'
  on-primary: '#003730'
  primary-container: '#54c7b5'
  on-primary-container: '#005047'
  inverse-primary: '#006b5f'
  secondary: '#87d89a'
  on-secondary: '#003919'
  secondary-container: '#01602e'
  on-secondary-container: '#87d899'
  tertiary: '#fac878'
  on-tertiary: '#432c00'
  tertiary-container: '#dcad5f'
  on-tertiary-container: '#5f4000'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#85f6e2'
  primary-fixed-dim: '#68d9c7'
  on-primary-fixed: '#00201c'
  on-primary-fixed-variant: '#005047'
  secondary-fixed: '#a3f5b4'
  secondary-fixed-dim: '#87d89a'
  on-secondary-fixed: '#00210c'
  on-secondary-fixed-variant: '#005227'
  tertiary-fixed: '#ffdeac'
  tertiary-fixed-dim: '#efbf6f'
  on-tertiary-fixed: '#281900'
  on-tertiary-fixed-variant: '#604100'
  background: '#101419'
  on-background: '#e0e2ea'
  surface-variant: '#31353b'
typography:
  headline-lg:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Geist
    fontSize: 15px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: -0.01em
  body-md:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Geist
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
  label-md:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
  label-sm:
    fontFamily: Geist
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.02em
  code-md:
    fontFamily: Geist Mono
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
  code-sm:
    fontFamily: Geist Mono
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  code-xs:
    fontFamily: Geist Mono
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 0.75rem
  margin: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 0.75rem
  space-lg: 1rem
  space-xl: 1.5rem
  space-2xl: 2rem
---

## Brand & Style

This design system establishes a quiet, dark, professional developer console and IDE environment for Orqen, a browser-native visual API workflow builder.

**Target Audience & Emotional Response:**
Built for backend engineers, API architects, and technical operators who spend hours inspecting payloads, debugging request chains, and orchestrating complex workflows. The interface must feel calm, precise, and unhurried—eliminating visual noise so users can focus entirely on node topology, data flow, and execution state.

**Design Style:**
A restrained **Minimalist / Corporate-Modern** dark-mode aesthetic tailored for high-density developer tooling. It relies on:
- **Tonal layering & crisp 1px borders** rather than drop shadows, gradients, or glassmorphism.
- **High-legibility typography** pairing clean geometric sans-serif UI labels with monospaced technical values.
- **Crisp outline iconography** (1.5px stroke) that maintains visual parity with 1px structural borders.
- **Disciplined accent usage**, reserving color strictly for primary actions, active selections, and semantic execution states.

## Colors

The design system operates exclusively in **dark mode**, engineered for low-glare, extended-session readability.

### Surface & Border Hierarchy
- **Ink Canvas (`#101419`):** The deepest background layer used for the infinite workflow graph canvas and application shell.
- **Panel Background (`#171D24`):** Secondary surface for sidebars, inspector drawers, top toolbars, and console logs.
- **Elevated Node Surface (`#202832`):** Raised surface for workflow nodes, modal dialogs, dropdown menus, and active cards.
- **Structural Borders (`#303B48`):** 1px solid borders separating panels, framing nodes, and defining input boundaries.

### Text & Iconography
- **Primary Text (`#E8EDF2`):** High-contrast off-white for headings, node titles, code values, and active labels.
- **Muted Text (`#A6B1BE`):** Subdued slate for metadata, timestamps, secondary descriptions, and inactive icons.

### Interactive & Semantic Accents
- **Primary Action & Selection (`#54C7B5`):** Restrained teal used for primary buttons, active node selection rings, focus states, and connection handles. Text on primary teal buttons must use `#102A24` for crisp contrast.
- **Success (`#79C98C`):** Indicates completed workflow runs, `2xx` HTTP responses, and valid schema states.
- **Warning (`#E9B96A`):** Indicates rate limits, deprecated endpoints, or non-blocking validation notices.
- **Error (`#F18B91`):** Indicates failed requests, `4xx`/`5xx` responses, and broken node connections.

No gradients, glowing neon effects, or translucent overlays are permitted.

## Typography

The typography system pairs **Geist** for all interface chrome, navigation, and prose with **Geist Mono** for technical values, JSON payloads, URLs, HTTP methods, and execution timing.

- **UI Hierarchy (`Geist`):** Compact and disciplined. Headings rarely exceed `24px` to preserve maximum screen real estate for the node canvas and inspector panels. Tight negative letter spacing (`-0.01em` to `-0.02em`) keeps multi-word titles crisp.
- **Technical Data (`Geist Mono`):** Applied to all code editors, endpoint paths, query parameters, status codes, and latency readouts (`e.g., 142ms`). Tabular numerals should be enabled wherever timing or counts are displayed to prevent layout jitter during live execution.

## Layout & Spacing

The design system uses a **fluid IDE workspace layout** anchored by a 4px base spacing scale (`4px`, `8px`, `12px`, `16px`, `24px`, `32px`).

### Workspace Structure
- **Top Bar:** Fixed height (`48px`), containing workflow breadcrumbs, environment selector, and primary execution controls.
- **Left Sidebar & Right Inspector:** Resizable docked panels (`#171D24`) separated from the central canvas by 1px `#303B48` borders.
- **Central Canvas:** Infinite pan-and-zoom workspace (`#101419`) housing elevated workflow nodes (`#202832`).

### Spacing Rhythm
- `4px` (`space-xs`): Tight icon-to-label gaps, inline badge padding, and compact list item separation.
- `8px` (`space-sm`): Standard gap between sibling controls, form labels to inputs, and toolbar button groups.
- `12px` (`space-md`): Internal padding for compact cards, inspector sections, and grid gutters.
- `16px` (`space-lg`): Standard panel padding, node internal padding, and outer workspace margins.
- `24px` (`space-xl`) & `32px` (`space-2xl`): Major section breaks within settings views and modal dialogs.

### Responsiveness
On smaller viewports (tablets or narrow windows), docked sidebars collapse into slide-over drawers to preserve at least 60% of the viewport width for the workflow canvas.

## Elevation & Depth

Depth in this design system is communicated exclusively through **subtle tonal shifts** and **1px solid borders (`#303B48`)**.

- **Level 0 (Canvas):** `#101419` — The foundational workspace.
- **Level 1 (Panels & Toolbars):** `#171D24` — Docked structural containers separated by 1px borders.
- **Level 2 (Nodes, Popovers & Modals):** `#202832` — Interactive workflow nodes and floating overlays, framed by 1px `#303B48` borders (or `#54C7B5` when selected).

**Strict Prohibitions:** Do not use drop shadows, ambient shadows, gradients, glowing neon effects, or backdrop-blur glassmorphism anywhere in the interface.

## Shapes

The shape language is **crisp and technical**, avoiding both harsh 0px corners and overly playful pill shapes:
- **Controls (`6px`):** Applied to buttons, text inputs, dropdowns, segmented controls, and tabs.
- **Nodes & Containers (`10px`):** Applied to workflow nodes on the canvas, modal dialogs, and floating inspector cards.
- **Badges & Status Tags (`4px`):** Applied to compact HTTP method tags (`GET`, `POST`) and semantic status indicators.

## Components

All components use crisp 1.5px outline icons, 1px `#303B48` borders where applicable, and zero drop shadows.

### Buttons
- **Primary:** `#54C7B5` background, `#102A24` text, `6px` radius, `8px 12px` padding. Used sparingly for primary actions (e.g., *Run Workflow*, *Deploy*).
- **Secondary:** `#202832` background, `#E8EDF2` text, 1px `#303B48` border, `6px` radius.
- **Ghost / Icon:** Transparent background, `#A6B1BE` icon/text, shifting to `#202832` background and `#E8EDF2` text on hover.

### Workflow Nodes
- Surface `#202832`, `10px` radius, 1px `#303B48` border.
- **Selected State:** 1px `#54C7B5` border (no outer glow).
- **Header:** Displays crisp outline icon, node title (`Geist` 14px), and status dot (`#79C98C`, `#E9B96A`, or `#F18B91`).
- **Body:** Monospace (`Geist Mono` 12px) endpoint summary or key-value preview.

### Input Fields & Code Editors
- `#101419` recessed background, 1px `#303B48` border, `6px` radius, `#E8EDF2` text, `#A6B1BE` placeholder.
- **Focus State:** Border transitions to `#54C7B5`.

### Chips & Badges
- `4px` radius, `2px 6px` padding, `Geist Mono` `11px` uppercase text.
- Semantic variants use a 1px border of the semantic color (`#79C98C`, `#E9B96A`, `#F18B91`) with matching text on `#171D24` background.

### Lists & Inspector Rows
- Compact `32px` or `36px` row height, `8px` horizontal padding, subtle `#171D24` to `#202832` hover state, separated by 1px `#303B48` hairlines where needed.

### Checkboxes & Radio Buttons
- `16px` size, `#101419` background, 1px `#303B48` border (`4px` radius for checkboxes, full circle for radios). Checked state fills with `#54C7B5` and `#102A24` checkmark/dot.