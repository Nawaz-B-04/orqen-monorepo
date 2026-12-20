# Web application

The guest entry is implemented; the visual editor is not yet implemented.

## File flow

`app/page.tsx` → `features/editor/containers/editor-container.tsx` → `features/editor/components/editor-welcome.tsx`.

The page owns routing, the container composes the feature, and the component renders typed props. All are server components for now. Add a client boundary when browser state or event handlers require one, rather than making the root layout a client component.

## Conventions

- No src directory. The @/* alias resolves from this application root.
- Feature code stays inside features/<name>. Add interfaces, schemas, api/endpoints, services, queries, hooks and store only when used.
- Generic UI accepts typed/native props and contains no domain requests. Compose complex accessible controls from vetted primitives when selected.
- Domain-aware components stay in their feature. Use named exports for components except Next.js route conventions; kebab-case filenames.
- TanStack Query will own remote state; editor state stays local. Neither library is installed yet.
- Keep our backend HTTP credentials separate from external workflow requests.

## Learning exercise

Trace the three files above, change the projectName prop in the container and observe the page in development. Explain why this does not need client state, an HTTP request or a query hook.
