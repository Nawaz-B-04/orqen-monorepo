# Proposal

## Why

The owner requested named feature hook files and the cleaner blank-line/Prettier setup from their other project. Current editor/search logic is embedded in components, and this workspace has only Next's ESLint config, with no formatter or fix scripts.

## What Changes

- Behavior-preserving extraction into use-workflow-editor.ts and use-node-library-search.ts; components retain presentation and simple context consumption.
- Add pinned Stylistic/Prettier/compatibility config and pnpm fix/format/check commands, matching the requested statement padding and import/directive exceptions.
- Format web source/configuration only, protecting generated files, documentation and exact approved reference bytes.
- Current Phase 1; directly authorized maintenance, not approval to implement the separately planned graph-editing milestone. No dependency changes beyond these development tools, UI change, new behavior, storage or execution.

## Capabilities

No runtime behavior delta. skip_specs is true because this is tooling plus a behavior-preserving extraction. Existing node-inspection and shell scenarios remain the verification contract.

## Impact

Web ESLint/Prettier files, web/root package scripts, lockfile, new feature hooks, editor/canvas/library components and web formatting. Preserve owner-written search/drag logic and current branch/worktree. Learning: custom hooks group stateful feature logic; built-in hooks need not each have a wrapper; formatting and linting have different responsibilities. Verify rule repair/idempotence, lint/types/build and existing browser regression scenarios.
