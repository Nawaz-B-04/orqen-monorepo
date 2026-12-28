# Web application

The guest frame and preview library UI are implemented with Tailwind, local fonts and reviewed Button/Input adaptations. Search is now an owner exercise: the agent's query/binding/filter code is removed, and all five entries remain visible until the owner connects it. Catalog definitions are not graph instances. Other regions remain placeholders; compact stacking and the 448px library remain.

## File flow

`app/page.tsx` → `features/editor/containers/editor-container.tsx` → `features/editor/components/editor-workspace.tsx` → header/title, client NodeLibrary, remaining WorkspacePlaceholder regions and WorkspaceStatusBar. The header uses shared Button/OrqenMark; the library uses shared Input and typed catalog/rows.

Page/container/workspace remain server components. NodeLibrary retains its client boundary for icons and the owner's upcoming local state. data/node-library.ts and interfaces/node-library.ts provide the catalog/contract; current matches is the full catalog. No request/service/query/store layer is needed. Prior completed search screenshots are historical; current filtering awaits the owner.

## Conventions

- No src directory. The @/* alias resolves from this application root.
- Feature code stays inside features/<name>. Add interfaces, schemas, api/endpoints, services, queries, hooks and store only when used.
- Generic UI accepts typed/native props and contains no domain requests. Compose complex accessible controls from vetted primitives when selected.
- Domain-aware components stay in their feature. Use named exports for components except Next.js route conventions; kebab-case filenames.
- TanStack Query will own remote state; editor state stays local. Neither library is installed yet.
- Keep our backend HTTP credentials separate from external workflow requests.

## Learning exercise

Follow ../../docs/lessons/03-node-library-search.md to trace Input -> setQuery -> filter -> rows and predict the whitespace-only result. Owner practice is pending. Prior lessons cover the header/Grid. Font imports are in app/layout.tsx, 49 values in styles/tokens.css/design/tokens.json, and aliases in app/globals.css. Input/Button source/license are in ../../docs/THIRD-PARTY.md. Phosphor 2.1.10 is the only added library package. Playwright remains deferred; installed-Chrome checks are labeled accurately.
