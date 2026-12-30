# Adopted UI source

## shadcn/ui Button

Source reviewed for the Tailwind header migration:
- Registry: https://ui.shadcn.com/r/styles/new-york-v4/button.json
- Registry SHA-256: 4b8d7d848742727973c1b088af8d15f0b628272a1316f2d2fa344e73ddff9e9c
- License: https://github.com/shadcn-ui/ui/blob/main/LICENSE.md
- License SHA-256: 1564074e13439397221ffd522e2e504d56561994a23d371aa5e3ad43e4f5423f
- Local adaptation: apps/web/components/ui/button.tsx, reviewed in the 2026-12-22 migration.

Retained the native button branch, CVA typed variants, class composition and data-slot pattern. Adapted classes and defaults to Orqen's primary/secondary API, 32px controls, 12px labels and approved focus/disabled behavior. Unused variants, sizes, asChild/Slot and their Radix dependency are not included. This is an owned adaptation of the reviewed source, not a full shadcn starter or automatic synchronization. Future complex primitives need their own source/dependency review. Runtime package licenses remain in their installed distributions/lockfile; this notice covers the adopted component source.

## shadcn/ui Input

- Reviewed registry: https://ui.shadcn.com/r/styles/new-york-v4/input.json
- Registry SHA-256: b1fffa12ba72ce30a291749012b47235eda110648b8106725ced22b5b31c8f1b
- Local adaptation: apps/web/components/ui/input.tsx, node-library increment on 2026-12-23.
- Reuses the MIT license below. Retains native input props, data-slot and cn composition. Fits Orqen's 32px controls, colors, typography and focus/disabled states; unused default-theme/file/error styling is omitted. No CLI, registry scripts or additional Input dependency was installed. Native query strings are accepted literally; validation/error-form behavior is not claimed.

## Phosphor icons

@phosphor-icons/react 2.1.10 is installed under MIT; its package distribution retains the license. Explicit CSR imports are used within the library's client boundary. Declared React/React DOM >=16.8 and Node >=10 ranges include the installed versions. Only search and five catalog icons are used; no root provider, icon CDN or whole UI theme is added.

## React Flow

@xyflow/react 13.1.0 is pinned for the owner-approved read-only canvas increment (2026-12-28). Package metadata declares MIT, Node >=20 and React/React DOM/types >=18, compatible with this workspace. Its installed MIT notice credits webkid GmbH, 2019–2025. The dependency distribution retains that notice. Reviewed the installed type declarations and required stylesheet along with the official ReactFlow/Controls documentation. Import the packaged stylesheet before Orqen's scoped token overrides; no generated application code or external scripts are adopted.

The package supplies diagram rendering and viewport controls, with transitive @xyflow/system, Zustand, classcat and react-compiler-runtime dependencies resolved in pnpm-lock.yaml. It does not supply workflow execution or a chosen application state store. Attribution stays visible; no React Flow Pro subscription/assets are used. Official references: https://reactflow.dev/api-reference/react-flow and https://reactflow.dev/api-reference/components/controls.

### MIT License (adopted shadcn source)

Copyright (c) 2023 shadcn

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

## Formatting development tools (2026-12-30)

Owner-requested code readability setup adds @stylistic/eslint-plugin 6.1.1, prettier 3.10.3 and eslint-config-prettier 10.2.0 as exact web devDependencies, all MIT according to installed package metadata. No source copied or runtime UI dependency added. Stylistic supplies only padding-line-between-statements; Prettier supplies syntax formatting; compatibility config keeps existing lint rules from fighting the formatter. Node/ESLint compatibility and optional peer metadata were inspected; no oxlint installed. pnpm package scripts were ignored during installation and its workspace policy is unchanged. Initial 6.1.2 was replaced to avoid an automatically added release-age exception. Behavior-preserving extraction/formatting evidence lives in node-inspection/r1/verification/hooks-formatting-2026-12-30. Docs: https://eslint.style/rules/padding-line-between-statements and https://prettier.io/docs/integrating-with-linters.html.
