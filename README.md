# Workflow (working title)

A browser-first visual API workflow builder and a learning-first full-stack engineering project. Open the editor without signing in, connect nodes, execute API chains and inspect results. Later, add accounts, cloud persistence and durable automation.

## Start here
Read AGENTS.md, then docs/PRODUCT.md, ARCHITECTURE.md, ROADMAP.md, ENGINEERING.md, DECISIONS.md and PROGRESS.md. Target architecture is mostly proposed; apps/web implements the guest frame, owner-written title search and a sample canvas with local dragging and node inspection. Click a node or use Tab then Enter/Space to inspect its existing title/type/summary; empty-canvas click or Escape clears selection. Positions and selection reset on refresh; output remains a placeholder. Graph creation/connection editing, editable configuration, execution and panel switching remain future work.

## Local development

Use Node.js 24.16 or newer within Node 24 and pnpm 12.30.1. From the repository root, with pnpm available:

```powershell
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000. If pnpm is not installed, use the pinned package through npm instead; `.cmd` avoids PowerShell script-policy restrictions without changing system settings:

```powershell
npm.cmd exec --yes --package=pnpm@12.30.1 --cache .npm-cache -- pnpm install --frozen-lockfile
npm.cmd exec --yes --package=pnpm@12.30.1 --cache .npm-cache -- pnpm dev
```

Use the same prefix with `pnpm lint`, `pnpm typecheck`, `pnpm build` or `pnpm spec:validate`. With pnpm installed, run these directly. `pnpm start` serves the production build after `pnpm build`. Dependency installation needs registry access on a fresh machine. No environment variables, backend services or accounts are required. Optional telemetry opt-outs are `NEXT_TELEMETRY_DISABLED=1` and `OPENSPEC_TELEMETRY=0`.

Formatting: `pnpm format` applies Prettier followed by ESLint spacing fixes; `pnpm lint:fix` applies only lint fixes. Check with `pnpm format:check` and `pnpm lint`. These target web source/configuration and exclude generated files, docs and approved design reference bytes. See docs/ENGINEERING.md for the hook and spacing conventions.

## Structure and learning

- `apps/web/app`: routes, root layout and CSS; no src folder.
- `apps/web/features/editor`: container and Tailwind-styled workspace/header/placeholder regions; shared adapted Button in components/ui.
- `openspec/changes/initialize-frontend`: proposal, scenarios, design and verification tasks.
- `.agents/skills`: project-local OpenSpec Codex workflows.
- `docs`: direction, decisions and actual progress.

See apps/web/README.md for conventions. Exercise: trace page → container → component, change the projectName prop and observe development reload. Explain why this static page does not need client state or an API hook.

## Working with Codex

Default to guided pair programming: understand the concepts and why, work in small steps, give the owner coding practice and pause at meaningful learning checkpoints. See [the learning agreement](docs/LEARNING.md). These instructions persist in AGENTS.md and OpenSpec project guidance.

For UI changes, read [DESIGN.md](DESIGN.md) and [the design workflow](docs/DESIGN-WORKFLOW.md). Significant UI needs approved local references before implementation. Stitch's Precision Workspace r3 reference is approved and preserved locally. The current layout maps its desktop regions and uses owner-approved stacked placeholders on compact windows. Playwright remains deferred/uninstalled; actual installed-Chrome evidence is preserved without claiming approved regression baselines.

The frontend initialization is authorized and implemented. Read the current progress and OpenSpec change before proposing the next increment. Editing, execution, persistence and email are not implemented. OpenSpec is available through `pnpm spec -- <arguments>`; Codex can discover project-local OpenSpec skills, or you can describe a change in plain language.

## Original context prompt
Paste the following prompt after opening this folder in Codex:

> Read AGENTS.md and all project documentation in the docs directory. Do not write application code or install dependencies yet. First demonstrate your understanding of the product, problems it solves, intended architecture, technology choices and rationale, incremental roadmap, learning-first philosophy, responsibilities we implement ourselves, and current phase and scope. Identify contradictions, missing requirements, risks or architectural concerns. Then propose how we should begin the first development phase. Wait for approval before implementation.
