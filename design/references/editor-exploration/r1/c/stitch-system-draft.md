# Unapproved Stitch-generated design system

Generated metadata; not canonical tokens. Review conflicts with intended-system.json before implementation.

---
name: Orqen
colors:
  surface: '#fcf9f2'
  surface-dim: '#dcdad3'
  surface-bright: '#fcf9f2'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3ec'
  surface-container: '#f1eee7'
  surface-container-high: '#ebe8e1'
  surface-container-highest: '#e5e2db'
  on-surface: '#1c1c18'
  on-surface-variant: '#57423d'
  inverse-surface: '#31312c'
  inverse-on-surface: '#f3f0e9'
  outline: '#8a726b'
  outline-variant: '#ddc0b9'
  surface-tint: '#a23e23'
  primary: '#8a2d13'
  on-primary: '#ffffff'
  primary-container: '#aa4428'
  on-primary-container: '#ffdad1'
  inverse-primary: '#ffb5a1'
  secondary: '#5f5f53'
  on-secondary: '#ffffff'
  secondary-container: '#e2e0d1'
  on-secondary-container: '#636357'
  tertiary: '#005466'
  on-tertiary: '#ffffff'
  tertiary-container: '#006e85'
  on-tertiary-container: '#b2ebff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdbd1'
  primary-fixed-dim: '#ffb5a1'
  on-primary-fixed: '#3b0800'
  on-primary-fixed-variant: '#82270d'
  secondary-fixed: '#e5e3d4'
  secondary-fixed-dim: '#c8c7b9'
  on-secondary-fixed: '#1b1c13'
  on-secondary-fixed-variant: '#47473c'
  tertiary-fixed: '#b3ebff'
  tertiary-fixed-dim: '#82d2eb'
  on-tertiary-fixed: '#001f27'
  on-tertiary-fixed-variant: '#004e5f'
  background: '#fcf9f2'
  on-background: '#1c1c18'
  surface-variant: '#e5e2db'
typography:
  headline-lg:
    fontFamily: Instrument Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Instrument Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Instrument Sans
    fontSize: 15px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: -0.01em
  body-md:
    fontFamily: Instrument Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Instrument Sans
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
  label-md:
    fontFamily: Instrument Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Instrument Sans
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
    lineHeight: 16px
  code-xs:
    fontFamily: IBM Plex Mono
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
Orqen is a browser-native visual API workflow builder designed for developers, technical product managers, and systems architects who value clarity, precision, and a calm working environment. The interface evokes the feel of a warm editorial utility workspace—tactile, paper-like, and grounded, rather than cold or hyper-futuristic.

This design system blends **Minimalism** with **Corporate / Modern** utility: generous breathing room, crisp 1px structural borders, and flat, legible surfaces. It explicitly rejects gradients, glowing effects, glassmorphism, and drop shadows on node cards, ensuring that complex API graphs remain scannable and fatigue-free during long debugging sessions.

## Colors
The palette is anchored in warm, paper-inspired neutrals that reduce eye strain while maintaining high contrast for technical data.

- **Canvas & Surfaces:** The primary workspace canvas uses a warm paper tone (`#F5F2EB`), while elevated panels, inspectors, and node cards sit on soft-white (`#FFFEFA`). Structural separation is achieved through warm stone `1px` borders (`#DCD6CA`).
- **Ink & Hierarchy:** Primary text, headings, and active icons use deep charcoal (`#292820`). Secondary labels, metadata, and inactive controls use muted olive-gray (`#66665A`).
- **Primary Action:** Burnt orange (`#AA4428`) is reserved strictly for primary CTAs, active node selection states, and key interactive highlights, always paired with crisp white (`#FFFFFF`) text.
- **Semantic Status:** Status indicators are tuned for legibility on warm surfaces:
  - **Success:** `#3C704F` (forest green) for 2xx responses and completed runs.
  - **Warning:** `#8B650E` (ochre) for rate limits, retries, or deprecated fields.
  - **Error:** `#B73838` (crimson) for 4xx/5xx failures and validation errors, kept distinct from the burnt orange primary accent.

## Typography
The typographic system pairs **Instrument Sans** for all interface chrome, headings, and prose with **IBM Plex Mono** for API endpoints, JSON payloads, headers, and status codes.

- **Interface Hierarchy:** Headings use tight negative tracking (`-0.01em` to `-0.02em`) and semibold weights (`600`) to establish clear structure without oversized display scales.
- **Technical Data:** All URLs, HTTP methods, variable tokens, and JSON blocks must use `IBM Plex Mono` with tabular figures enabled so aligned columns of keys, values, and timestamps remain scannable.
- **Responsive Scaling:** Because Orqen is a desktop-first workflow canvas, headline sizes remain compact (`24px` max), requiring no separate mobile-specific display overrides.

## Layout & Spacing
Orqen uses a **Fluid grid** tailored for an infinite-canvas workspace flanked by docked utility panels.

- **Strict 4px Rhythm:** Every margin, padding, and gap adheres strictly to the 4px base unit (`4px`, `8px`, `12px`, `16px`, `24px`, `32px`).
- **Workspace Anatomy:** The top toolbar spans 100% width with `16px` horizontal padding. Left (node palette) and right (inspector/JSON preview) panels dock cleanly against the `#F5F2EB` canvas, separated by `1px` `#DCD6CA` borders.
- **Responsive Behavior:** On viewports below `1024px`, side panels collapse into slide-over drawers to preserve canvas real estate, while maintaining `16px` (`1rem`) gutters and `24px` (`1.5rem`) outer margins in modal and settings views.

## Elevation & Depth
Visual hierarchy is communicated through **Tonal layers** and **Low-contrast outlines** rather than drop shadows or blurs.

- **Flat Surface Stacking:** The `#F5F2EB` paper canvas sits at the base layer. Node cards, inspector panels, and modals sit on `#FFFEFA` soft-white, creating subtle, natural separation.
- **1px Structural Borders:** All containers, node cards, and inputs use crisp `1px solid #DCD6CA` borders. Selected nodes replace this border with a `1px` (or `2px` focus ring) `#AA4428` burnt orange outline.
- **No Shadows or Effects:** Node cards are strictly flat with zero drop shadows. Gradients, glowing effects, and backdrop blurs are prohibited across the entire interface.

## Shapes
The shape language is crisp and functional, using restrained corner radii that feel engineered rather than bubbly.

- **Controls & Inputs (`6px`):** Buttons, text inputs, dropdowns, and small badges use a `6px` border radius.
- **Node Cards & Panels (`10px`):** Workflow node cards, floating toolbars, and modal dialogs use a `10px` border radius to soften the grid without losing technical precision.

## Components

- **Buttons:**
  - *Primary:* Solid `#AA4428` fill, `#FFFFFF` text, `6px` radius, `8px 16px` padding. Hover darkens slightly without adding shadows.
  - *Secondary:* `#FFFEFA` fill, `1px solid #DCD6CA` border, `#292820` text, `6px` radius.
  - *Ghost:* Transparent background, `#66665A` text, `#F5F2EB` hover fill.
- **Node Cards:**
  - `#FFFEFA` background, `1px solid #DCD6CA` border, `10px` radius, zero shadow.
  - Header bar displays the HTTP method badge (`IBM Plex Mono`, `11px` uppercase) and node title (`Instrument Sans`, `14px` semibold).
  - Selected state applies a `#AA4428` border.
- **Chips & Status Badges:**
  - `6px` radius, `4px 8px` padding, `IBM Plex Mono` `11px` text.
  - Semantic variants use `#3C704F` (success), `#8B650E` (warning), and `#B73838` (error) for text and subtle `1px` borders on `#FFFEFA` or tinted paper backgrounds.
- **Input Fields & Code Editors:**
  - `#FFFEFA` background, `1px solid #DCD6CA` border, `6px` radius, `8px 12px` padding.
  - URLs, headers, and JSON bodies render in `IBM Plex Mono` (`13px`). Focus state shifts border to `#AA4428`.
- **Lists, Checkboxes & Radio Buttons:**
  - List items use `8px` vertical padding and `1px` `#DCD6CA` bottom dividers.
  - Checkboxes (`4px` radius) and radio buttons use `1px solid #DCD6CA` borders in `#FFFEFA`, filling with `#AA4428` and a `#FFFFFF` indicator when checked.