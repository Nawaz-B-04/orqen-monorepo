# Guided learning agreement

The owner explicitly requested a lasting learning-first, pair-programming workflow on 2026-12-20. Learning how and why to code is part of the outcome of every implementation increment. AGENTS.md sets the agent rules; OpenSpec project guidance carries them into future proposals, designs, tasks and implementation sessions.

## Default session flow

1. Start with product context: which phase/module and visible part we are building, why it matters, and what the current step will finish. Then explain the concrete problem and introduce only the concepts needed now. Define unfamiliar terms; ask about prior familiarity when useful rather than assuming a level. The owner explicitly asked for this orientation after the header exercise felt disconnected.
2. Show the simplest solution, where it falls short, and why our chosen solution is appropriate. Discuss a relevant alternative and its trade-off. Do not introduce infrastructure without a demonstrated need.
3. Map the idea to the current files and a real action/data flow. Use a small example or diagram when it helps.
4. Agree on a small coding step and its ownership. Demonstrate enough to make the pattern understandable, then offer the owner a related piece to write. For example: demonstrate a typed Button prop, then have the owner add a disabled state; demonstrate adding a node, then have them reason about deletion and connected edges.
5. Ask one focused question when it reveals an important concept: predict what happens, explain why state belongs somewhere, or diagnose a failure. Wait for a response before dependent work. Give hints before supplying an exercise solution unless a direct solution is requested.
6. Verify behavior with appropriate checks and explain what the evidence establishes. Walk through the changed code and a realistic failure/debugging case.
7. Recap, record the exercise/open question and stop before the next increment. The owner can explicitly request a full worked demonstration or delegate implementation; apply that request to its stated scope without dropping the explanation.

This is collaborative learning, not an examination. Do not interrupt every small edit with a quiz, withhold direct answers, invent a knowledge assessment or assume explanation equals understanding. Routine authorized setup/checks can proceed; teaching checkpoints belong at meaningful concept boundaries.

## OpenSpec expectations

- Proposal: learning objective and small first increment alongside product scope.
- Design: prerequisites, concept explanation, simplest solution/limitations, rationale, alternatives, actual code/data flow and failure investigation.
- Tasks: short implementation slices with clear owner/agent responsibility, verification and an understanding checkpoint.
- Behavior specs: observable application requirements/scenarios. Keep the teaching plan separate from the product's runtime behavior.
- Progress: actual implementation evidence and learning evidence are distinct. An owner exercise remains pending until attempted or explicitly skipped/delegated; do not mark it done merely because the agent implemented similar code.

## Learning record

On 2026-12-20 the owner self-reported being comfortable with React props and state. Use that starting point without repeating introductory lessons; it is not a formal assessment or evidence of mastery. The next planned concepts are semantic design tokens, CSS Grid sizing and state ownership across server/client components.

Use this compact record after each increment:

| Increment | Concepts introduced | Owner practice/evidence | Open question / next exercise |
|---|---|---|---|
| Learning agreement established | Guided explanations, code ownership and checkpoints | Owner explicitly requested this approach; no exercise assessed | Choose a small owner coding task in the first editor proposal |
| Workspace proposal | Tokens, Grid sizing and server/client boundaries planned | Owner self-reported familiarity with props/state; no coding exercise attempted | First slice: write an adjacent workflow title/status component after an agent demonstration |
| 2026-12-21 header demonstration | Semantic tokens versus spacing scales, local fonts, native button prop types, CSS Modules and composition slots introduced | Agent implemented the example; owner exercise and checkpoint response pending | Follow lessons/01-tokens-fonts-header.md: write WorkflowTitle/WorkflowStatus and explain the supporting-text color choice before the Grid slice |
| Styling preference clarified | Compared CSS Modules with Tailwind and selective shadcn reuse | Owner selected Tailwind plus shadcn where required; no coding exercise completed | Migrate the header/Button and update teaching examples first; then offer only the simplified WorkflowTitle exercise before status/layout work |
| 2026-12-22 Tailwind migration demonstration | Utilities versus CSS declarations, @theme token mapping, cn custom theme groups, CVA variants and shadcn source ownership introduced | Agent migration/checks complete; owner exercise and response still pending | Create WorkflowTitle with a typed title prop and pass it into the existing title slot; no extra styling/state needed; review before status/Grid work |
| 2026-12-22 delegated title example | Product/module orientation, title prop through the header's children slot and inherited typography explained | Owner asked the agent to do the task; agent implemented WorkflowTitle. This is delegated work, not owner practice or demonstrated understanding | Walk through the visible editor header and confirm the data/style flow before status or Grid work |
| 2026-12-22 layout-only Grid demonstration | Coordinated Grid rows/columns, full-height side regions, minmax(0,1fr), intrinsic minimums, local scrolling and compact stacking introduced | Owner previously identified title call-site line 12; approved agent-built layout and stacked compact placeholders. Agent verified layout; owner sizing/overflow exercise not attempted or assessed | Lesson 02: predict what loses 60px when output height changes from 220px to 280px, then inspect using temporary DevTools values |
| 2026-12-23 node-library demonstration | Controlled Input, local client boundary, derived filter/map results, stable catalog keys and native field props introduced | Owner approved agent implementation; real typing/browser checks passed. Owner practice/understanding remains unassessed | Lesson 03: predict why three spaces show all rows; try branch and identify the matching field before graph work |
| 2026-12-23 search ownership change | Owner-selected coding practice | Owner explicitly requested to implement search themselves; agent removed completed search logic and left compiling UI/catalog TODOs. No owner attempt yet | Owner wires state, Input and derived matches; agent gives hints/reviews without filling TODOs unless asked |

Record factual observations such as “introduced”, “attempted”, “explained back” or “pending”. Do not label concepts mastered without evidence. Track only project learning context; no sensitive or speculative personal assessment.
