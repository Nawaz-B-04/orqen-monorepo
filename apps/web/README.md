# Web application

The guest editor layout preview is implemented, including Tailwind, local fonts and the reviewed shadcn Button adaptation. Header, library, canvas, output, inspector and status regions are present. The temporary welcome page is removed. Node specimens, configuration, graph editing, execution and panel switching are not yet implemented. Below 1200px all placeholders stack in the owner-approved intermediate layout.

## File flow

`app/page.tsx` → `features/editor/containers/editor-container.tsx` → `features/editor/components/editor-workspace.tsx` → header/title, WorkspacePlaceholder regions and WorkspaceStatusBar. The header uses shared Button/OrqenMark.

The page owns routing, the container composes the feature, and the component renders typed props. All are server components for now. Add a client boundary when browser state or event handlers require one, rather than making the root layout a client component.

## Conventions

- No src directory. The @/* alias resolves from this application root.
- Feature code stays inside features/<name>. Add interfaces, schemas, api/endpoints, services, queries, hooks and store only when used.
- Generic UI accepts typed/native props and contains no domain requests. Compose complex accessible controls from vetted primitives when selected.
- Domain-aware components stay in their feature. Use named exports for components except Next.js route conventions; kebab-case filenames.
- TanStack Query will own remote state; editor state stays local. Neither library is installed yet.
- Keep our backend HTTP credentials separate from external workflow requests.

## Learning exercise

Follow ../../docs/lessons/02-workspace-grid.md to trace Grid sizing and local overflow. Predict what grows/shrinks when output height changes; owner practice is pending. The earlier title worked example remains in lesson 01, now composed by EditorWorkspace. Font imports are in app/layout.tsx, values in styles/tokens.css and ../../design/tokens.json (49 matching tokens), and Tailwind mappings in app/globals.css. The Turbopack adapter is in next.config.ts and cn in lib/utils.ts. Button source/license are in ../../docs/THIRD-PARTY.md. Playwright remains deferred; browser evidence is accurately labeled installed-Chrome checks.
