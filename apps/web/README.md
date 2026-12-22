# Web application

The guest entry and tokens/fonts/header demonstration are implemented, including the Tailwind migration and reviewed shadcn Button adaptation. The full workspace and graph editor are not yet implemented. The existing starter body remains until the layout slice.

## File flow

`app/page.tsx` → `features/editor/containers/editor-container.tsx` → `features/editor/components/editor-welcome.tsx` → `workspace-header.tsx` → shared Button/OrqenMark.

The page owns routing, the container composes the feature, and the component renders typed props. All are server components for now. Add a client boundary when browser state or event handlers require one, rather than making the root layout a client component.

## Conventions

- No src directory. The @/* alias resolves from this application root.
- Feature code stays inside features/<name>. Add interfaces, schemas, api/endpoints, services, queries, hooks and store only when used.
- Generic UI accepts typed/native props and contains no domain requests. Compose complex accessible controls from vetted primitives when selected.
- Domain-aware components stay in their feature. Use named exports for components except Next.js route conventions; kebab-case filenames.
- TanStack Query will own remote state; editor state stays local. Neither library is installed yet.
- Keep our backend HTTP credentials separate from external workflow requests.

## Learning exercise

Follow ../../docs/lessons/01-tokens-fonts-header.md. Start with WorkflowTitle only: a typed title prop rendered inside a span, replacing the temporary title span in EditorWelcome. The header's Tailwind classes provide typography; no CSS file or state is needed. Owner practice remains pending; status comes after review. Font imports are in app/layout.tsx, values in styles/tokens.css and ../../design/tokens.json, and Tailwind mappings in app/globals.css. The Turbopack adapter is configured in next.config.ts; cn is in lib/utils.ts. Button source/license are documented in ../../docs/THIRD-PARTY.md. Playwright remains deferred.
