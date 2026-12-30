# Design

## Context and authorization

The owner's 2026-12-30 message explicitly requests use-prefixed hook organization and the supplied padding rule plus Prettier. Apply this reversible maintenance now; the graph-feature proposal remains planning-only. Continue on the existing owner worktree without branch switching/commits. UI impact is non-significant: source organization/formatting only, with unchanged DOM/behavior/tokens and existing approved r3/node-inspection-r1 references reused.

## Decisions and alternatives

Move WorkflowEditor's state, derived lookup and handlers into hooks/use-workflow-editor.ts. Move NodeLibrary's owner-written search/filter/categories into hooks/use-node-library-search.ts. Move canvas key handling into the editor hook and pass it as a typed prop. Keep useContext directly in custom node rendering: a pass-through wrapper adds no responsibility. Preserve the functional changes.applyTo updater, literal title-only filter, default fixture data and selection/focus behavior. Custom hook names start with use; filenames use use-*.ts. Pure helpers remain ordinary functions, not fake hooks.

Add @stylistic/eslint-plugin 6.1.1, prettier 3.10.3 and eslint-config-prettier 10.2.0 as web devDependencies after inspecting npm metadata. Stylistic supports ESLint 9/Node 24; its optional oxlint peer does not justify installing another linter. Load compatibility config before our explicit padding rule so it cannot turn off the requested policy. Use error severity: existing lint --max-warnings=0 already rejects warnings, so this keeps enforcement clear without changing warning tolerance.

Use the owner's tabWidth 2, semi true, singleQuote false, trailingComma all and printWidth 80. Set endOfLine lf to respect .gitattributes rather than the other repo's auto value. Prettier formats syntax; ESLint inserts required statement padding. format runs Prettier then lint:fix; format:check checks Prettier, and lint separately verifies padding. Verify the sequence is idempotent. No prettier-as-lint plugin, save hook, editor setting or whole styling preset is needed. An unconfigured formatter alone would not enforce blank lines; a global Stylistic preset would introduce unrequested rules.

Scope formatter execution to apps/web with ignores for node_modules/.next/out/coverage/next-env.d.ts/tsbuildinfo/.env*/README. Root scripts delegate through pinned pnpm. Existing owner files may receive formatting only; no logic fix or search-copy change is bundled. Documentation and approved design exports are outside that execution root.

## Verification and failures

Inspect the resolved ESLint rule and use an in-memory unpadded TS snippet to verify a fix and preserved import/directive grouping. Run format, then format:check plus lint and ensure a second formatting pass leaves source hashes unchanged. Run types/build, fixture/token checks and existing installed-Chrome node-inspection scenarios under the standing Playwright deferral. Compare ASTs of formatted files, allowing only the explicit hook extraction/config/script additions; do not infer behavior from formatting alone. Approved reference hashes must remain exact.

Potential failures: a late compatibility config disables padding (inspect resolved config); Prettier/ESLint fight (run twice); a dependency is incompatible (check metadata and actual lint); extracting callbacks changes closure dependencies (preserve updater and test keys/drag/search); a broad formatter touches references (limit cwd and verify hashes). No new application security boundary or network/storage behavior is introduced.

## Learning and review

Explain custom hooks as ordinary use-prefixed functions calling React hooks, with state still owned by the consuming component; extraction does not create a global store. Owner directly requested this maintenance as an agent demonstration. Optional later exercise: trace onNodesChange's prop type to the hook's functional updater. Record no owner practice/understanding without a response. Report actual evidence, then stop at the graph-feature proposal rather than silently implementing it.
