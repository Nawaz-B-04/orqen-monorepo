# Design

## Context
Phase 1 foundation only, authorized by the owner's request to begin frontend initialization. Repository initially contains documentation and Git metadata, with no application. Node 24.16.0 is available. PowerShell blocks npm.ps1; npm.cmd works.

## Goals / Non-Goals
Create a reproducible frontend entry and explicit feature boundaries. Do not implement the canvas, install future feature libraries, create empty layer directories or scaffold backend services.

## Decisions
- Use apps/web with App Router at its root, no src. Page composes an editor container which renders the starter view. Keep this static entry as server components until interactivity requires a client boundary.
- Use pnpm workspaces, pinned package versions and a committed lockfile. Root scripts delegate to @orqen/web. OpenSpec is a root development dependency. A bootstrap invocation through npm.cmd exec avoids a global installation.
- Use Next.js 16.5.3, React 19.3.1, TypeScript 5.9.3, ESLint 9.39.2 and eslint-config-next 16.5.3. TypeScript 7 is outside the selected Next lint config's supported range. Use plain CSS and system fonts initially; Tailwind and a component library require later selection.
- Keep a single editor feature; endpoints, interfaces, services, queries and hooks are created when used. Generic UI stays outside features; engine logic will live in packages/workflow-engine.
- Normalize our application HTTP errors in one transport layer later. External workflow HTTP execution must never inherit application session headers.

## Alternatives / Trade-offs
A single root app is simpler but would later need relocation for API/worker workspaces. A full generator adds starter assets and defaults we do not need. A small manual scaffold makes each configuration file reviewable. Plain CSS avoids an extra styling dependency at initialization; a design system can be selected with the editor increment.

## Risks / Failure Scenarios
Dependency downloads may require network approval. Windows script policy requires .cmd wrappers. Production build and smoke checks must distinguish environment failures from implementation failures. No workflow behavior is available yet.

## Verification
Validate the OpenSpec change, run lint and TypeScript checking, build for production, then start the production server and check root response/content. Inspect responsive CSS and semantic markup; automated browser layout verification is not included.

## Learning
Understand workspace scripts, App Router layouts, server components, feature composition and the difference between a type check and production build. Exercise: trace app/page.tsx to the container and starter component; change its explanatory text and observe development reload.
