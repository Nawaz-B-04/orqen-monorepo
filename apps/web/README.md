# Web application

The guest frame and preview library UI use Tailwind, local fonts and reviewed Button/Input adaptations. The owner implemented title-only library search. A four-node/three-edge sample canvas supports local dragging and read-only node inspection; output remains a placeholder. Positions and selection reset on reload. Catalog definitions are not graph instances. Existing compact stacking and the 448px library remain.

## File flow

`app/page.tsx` → `features/editor/containers/editor-container.tsx` → `features/editor/components/editor-workspace.tsx` → header/title, client NodeLibrary, client WorkflowEditor and WorkspaceStatusBar. WorkflowEditor renders WorkflowCanvas, the output placeholder children slot and NodeInspector as direct Grid siblings. The header uses shared Button/OrqenMark; the library uses shared Input and typed catalog/rows.

Page/container/workspace remain server components. NodeLibrary owns title-only search state. WorkflowEditor owns current sample nodes and selected identity, preserving the owner's functional dragging updater and deriving the inspector node by ID. React Flow 13.1.0 supplies viewport/edge infrastructure; our custom components supply appearance and scoped keyboard inspection. No request/service/query/global-store layer is needed; no editable configuration, storage or execution exists.

## Conventions

- Substantial editor state and handlers live in hooks/use-workflow-editor.ts; owner-written title search/derived results live in hooks/use-node-library-search.ts. Components call the use-prefixed hooks and render. State still belongs to each consuming component, not a global store.
- Run root pnpm format or pnpm lint:fix for the requested clean formatting/statement padding. pnpm format:check and pnpm lint verify it; .prettierrc.json uses 80 columns, semicolons, double quotes, 2 spaces and LF. Generated files and documentation are ignored.

- No src directory. The @/* alias resolves from this application root.
- Feature code stays inside features/<name>. Add interfaces, schemas, api/endpoints, services, queries, hooks and store only when used.
- Generic UI accepts typed/native props and contains no domain requests. Compose complex accessible controls from vetted primitives when selected.
- Domain-aware components stay in their feature. Use named exports for components except Next.js route conventions; kebab-case filenames.
- TanStack Query is proposed for future remote state; editor state currently uses local React state. No query or global state library is installed.
- Keep our backend HTTP credentials separate from external workflow requests.

## Learning exercise

Follow ../../docs/lessons/05-node-inspection.md to trace click -> selected ID -> current node -> inspector, or revisit lesson 03 for title search. The owner wrote search/drag logic and delegated the inspection increment; unanswered understanding exercises remain pending. Font imports are in app/layout.tsx, 51 matching values in styles/tokens.css/design/tokens.json, and aliases in app/globals.css. Input/Button/Phosphor/React Flow source/license records are in ../../docs/THIRD-PARTY.md. Playwright remains deferred; installed-Chrome checks are labeled accurately. Actual inspection evidence lives under ../../design/references/node-inspection/r1/verification/2026-12-29; owner rendered review remains separate.
