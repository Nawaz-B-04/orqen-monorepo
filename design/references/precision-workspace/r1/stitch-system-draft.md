# Unapproved generated design system

---
name: Precision Workspace
colors:
  surface: '#121314'
  surface-dim: '#121314'
  surface-bright: '#39393a'
  surface-container-lowest: '#0d0e0f'
  surface-container-low: '#1b1c1d'
  surface-container: '#1f2021'
  surface-container-high: '#292a2b'
  surface-container-highest: '#343536'
  on-surface: '#e3e2e3'
  on-surface-variant: '#bdc9c2'
  inverse-surface: '#e3e2e3'
  inverse-on-surface: '#303031'
  outline: '#88938d'
  outline-variant: '#3e4944'
  surface-tint: '#79d9b4'
  primary: '#95f6cf'
  on-primary: '#003828'
  primary-container: '#79d9b4'
  on-primary-container: '#005f46'
  inverse-primary: '#006c50'
  secondary: '#c3c7cd'
  on-secondary: '#2c3136'
  secondary-container: '#45494f'
  on-secondary-container: '#b5b9bf'
  tertiary: '#ffdcc8'
  on-tertiary: '#502503'
  tertiary-container: '#ffb78a'
  on-tertiary-container: '#7a4622'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#95f5cf'
  primary-fixed-dim: '#79d9b4'
  on-primary-fixed: '#002116'
  on-primary-fixed-variant: '#00513c'
  secondary-fixed: '#dfe3e9'
  secondary-fixed-dim: '#c3c7cd'
  on-secondary-fixed: '#181c21'
  on-secondary-fixed-variant: '#43474c'
  tertiary-fixed: '#ffdbc8'
  tertiary-fixed-dim: '#ffb78a'
  on-tertiary-fixed: '#311300'
  on-tertiary-fixed-variant: '#6b3a17'
  background: '#121314'
  on-background: '#e3e2e3'
  surface-variant: '#343536'
typography:
  workflow-title:
    fontFamily: IBM Plex Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  panel-heading:
    fontFamily: IBM Plex Sans
    fontSize: 13px
    fontWeight: '600'
    lineHeight: 20px
  node-title:
    fontFamily: IBM Plex Sans
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 20px
  body-default:
    fontFamily: IBM Plex Sans
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
  label-secondary:
    fontFamily: IBM Plex Sans
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  label-strong:
    fontFamily: IBM Plex Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
  mono-default:
    fontFamily: IBM Plex Mono
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
  mono-compact:
    fontFamily: IBM Plex Mono
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  mono-method:
    fontFamily: IBM Plex Mono
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 0.5rem
  margin: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 0.75rem
  space-lg: 1rem
  space-xl: 1.5rem
---

## Brand & Style

This design system powers Orqen, a professional browser-native visual API workflow orchestration and automation desktop application. Designed for backend engineers, API architects, and DevOps teams, the interface prioritizes clarity, high information density, and surgical precision over decorative flair.

The visual language blends **Minimalism** with a **Corporate / Modern** desktop utility aesthetic. Every pixel serves a functional purpose:
- **Calm, Distraction-Free Focus:** A neutral graphite dark environment eliminates visual fatigue during extended debugging and orchestration sessions.
- **High-Density Utilitarian:** Compact typography and tight, predictable spacing allow complex node graphs, request/response payloads, and inspector panels to coexist cleanly.
- **Zero Ornamentation:** No decorative gradients, no glassmorphism, and no glowing effects. Hierarchy is communicated strictly through tonal surface stepping, crisp 1px borders, and restrained accent usage.

## Colors

The palette is built on a strictly neutral graphite dark scale—avoiding blue-tinted slates—paired with a single crisp mint accent for primary actions and selection states.

### Surface & Border Hierarchy
- **Application Background (`#101112`):** The deepest base layer framing the entire desktop window.
- **Canvas Background (`#131415`):** The infinite or bounded workspace where API workflow nodes and connections live.
- **Panels Background (`#171819`):** Docked sidebars, node libraries, and inspector drawers.
- **Component Surface (`#1C1D1F`):** Interactive cards, workflow nodes, input fields, and elevated controls.
- **Subtle Borders (`#2B2D30`):** 1px structural dividers separating panels, node boundaries, and table rows.

### Typography & Accent
- **Main Text (`#E8E9EB`):** High-legibility off-white for primary labels, node titles, and payload content.
- **Secondary Text (`#A1A5AB`):** Muted neutral gray for metadata, timestamps, and inactive labels.
- **Brand & Action Accent (`#79D9B4`):** Crisp mint reserved for primary CTAs, active toggles, and the 1px selection outline on active nodes.

### Semantic Status
Status colors must remain clearly distinguishable from the `#79D9B4` mint selection accent and should always be paired with text or icon cues:
- **Success:** Muted, clear green (e.g., `#4ADE80`) for `2xx` HTTP responses and passed assertions.
- **Warning:** Warm amber (e.g., `#FBBF24`) for `3xx` redirects, rate-limit alerts, and deprecation notices.
- **Error:** Soft red (e.g., `#F87171`) for `4xx`/`5xx` failures, broken connections, and validation errors.

## Typography

The type system pairs **IBM Plex Sans** for all interface chrome with **IBM Plex Mono** for technical data. To maintain a disciplined, high-density desktop environment, **no oversized headings** are permitted, and **no text may fall below 12px**.

### Role Allocation
- **IBM Plex Sans:** Used for workflow titles (`14px/20px`, weight `600`), panel headings (`13px/20px`, weight `600`), node titles (`13px/20px`, weight `500`), default interface copy (`13px/20px`, weight `400`), and secondary labels (`12px/16px`).
- **IBM Plex Mono:** Strictly used for URLs, HTTP methods (`GET`, `POST`, `PUT`, `DELETE`), request/response headers, auth tokens, JSON payloads, and execution timings.

## Layout & Spacing

Orqen uses a **fluid multi-pane desktop grid** anchored by a central workflow canvas, flanked by collapsible docked panels (node library on the left, configuration inspector on the right) and a compact top toolbar.

### Spacing Rhythm
All layout distances adhere strictly to a **4px base scale** (`4px`, `8px`, `12px`, `16px`, `20px`, `24px`):
- **4px (`space-xs`):** Tight inline gaps between icons and labels, or stacked key-value pairs.
- **8px (`space-sm` / `gutter`):** Standard gap between adjacent controls, form rows, and toolbar items.
- **12px (`space-md`):** Internal padding for compact cards, workflow nodes, and list items.
- **16px (`space-lg` / `margin`):** Standard panel padding and section separation.
- **24px (`space-xl`):** Generous separation for modal bodies and major layout regions.

### Responsiveness
As a desktop-first browser application, the layout prioritizes wide viewports (`>= 1280px`) with simultaneous side panels. On narrower viewports (`< 1024px`), side panels collapse into overlay drawers to preserve unobstructed canvas space.

## Elevation & Depth

Hierarchy is achieved through **tonal surface stepping** and **low-contrast 1px outlines** (`#2B2D30`), rather than heavy drop shadows or blurs.

- **Tonal Layers:** Depth progresses cleanly from the `#101112` application frame to the `#131415` canvas, `#171819` panels, and `#1C1D1F` interactive components.
- **Minimal Shadows:** Shadows are omitted on all docked panels and canvas nodes. Only transient floating overlays (dropdown menus, context menus, modals) may use a subtle, tight dark shadow to separate from the underlying surface.
- **Zero Glow & Zero Glass:** Glowing accents, decorative gradients, and backdrop-filter glassmorphism are strictly prohibited.
- **Selection State:** Selected workflow nodes and active focus states are indicated by a crisp **1px `#79D9B4` mint outline**.

## Shapes

The shape language is restrained and technical, avoiding pill-shaped elements entirely:
- **Controls (4px):** Buttons, inputs, checkboxes, and compact badges use a `4px` (`0.25rem`) border radius.
- **Nodes (6px):** Workflow nodes and interactive cards use a `6px` (`0.375rem`) border radius.
- **Overlays (8px max):** Modals, popovers, and context menus are capped at an `8px` (`0.5rem`) border radius.
- **No Pills:** Full-radius (`9999px`) pill shapes are not used.

## Components

All components use **Phosphor-style outlined icons with consistent 1.5px strokes**, `1px` `#2B2D30` borders, and strict adherence to the 4px spacing scale.

- **Buttons:** `4px` radius, `13px/20px` IBM Plex Sans. Primary actions use `#79D9B4` background with `#101112` dark text. Secondary actions use `#1C1D1F` surface with `#2B2D30` border and `#E8E9EB` text.
- **Chips & Status Badges:** `4px` radius (never pills), `12px/16px` IBM Plex Mono for HTTP methods and status codes, paired with semantic status colors and 1.5px outlined icons.
- **Lists:** Compact rows (`32px`–`36px` height) with `8px` horizontal padding, `#2B2D30` hairline dividers, and subtle `#1C1D1F` hover states.
- **Checkboxes & Radio Buttons:** `4px` radius for checkboxes, `1px` `#2B2D30` border on `#1C1D1F` surface, filling with `#79D9B4` when checked.
- **Input Fields:** `4px` radius, `#1C1D1F` background, `1px` `#2B2D30` border, transitioning to `1px` `#79D9B4` on focus. Technical inputs (URLs, headers) use `IBM Plex Mono`.
- **Workflow Nodes (Cards):** `6px` radius, `#1C1D1F` surface, `1px` `#2B2D30` border (`#79D9B4` when selected). Header displays a 1.5px outlined icon and `13px/20px` weight `500` title; body displays compact `12px/16px` monospace endpoint/timing metadata.
- **Inspector & Code Editors:** Docked `#171819` panels housing tabbed JSON/header editors in `IBM Plex Mono` (`13px/20px`) with subtle `#2B2D30` section dividers.