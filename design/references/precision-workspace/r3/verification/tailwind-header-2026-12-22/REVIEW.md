# Tailwind header migration — actual application evidence

Status: agent-inspected, owner rendered review pending. These captures are not approved regression baselines. Playwright remains deferred by the owner for this header work.

- Approved reference: ../../desktop-1440x900.png and ../../approval.md, unchanged.
- Previous application evidence: ../header-slice-2026-12-21/REVIEW.md and capture-audit.json.
- Route/state: http://127.0.0.1:3100/, guest preview, placeholder title/status, disabled Export/Run, temporary starter body.
- Code state: uncommitted work on feat/build-editor-workspace-shell, based on 3bfe85d. No commit/push or full-editor implementation is claimed.
- Environment: Windows, installed Chrome 159.0.8154.58, Node v24.16.0, production build, isolated temporary profile, device scale 1. Captured using a temporary Node/CDP helper, not Playwright. Browser closed after capture.
- Files: desktop-1440x900.png, compact-1024x768.png, narrow-390x844.png and capture-audit.json. The PNG sizes match their viewport names.

Method: visually inspected desktop and narrow screenshots against the approved header intent and prior application captures, then compared numeric measurements. No pixel-diff or full-screen conformance claim.

Results: all three header heights exactly match previous evidence (76px, 76px, 125px). At desktop, navigation/toolbar are 36/40px, title 14px, buttons 32px high with 12px text and 4px radius. Panel/app backgrounds and button foreground/background values match the token contract. The five selected IBM Plex weights load from same-origin assets; Mono was explicitly loaded by the helper because this slice has no rendered technical output. No horizontal overflow or external app request was observed.

Keyboard Tab exposed the skip link with a visible outline at each size. A temporary long-title substitution stayed contained at each size and was restored before capture; it does not implement the owner's component or graph state. Export/Run remain native disabled buttons with type=button and the existing explanation. Owner title/status practice remains pending.

Reset handling: Tailwind preflight removes native heading weights and paragraph margins. Explicit rules retain those characteristics for the provisional starter body; it remains outside the approved editor layout. The header's old CSS Modules were removed only after lint, typecheck and build passed. Source scanning is scoped to apps/web, excluding external design-reference HTML. No blanket shadcn theme, font switch, Slot/Radix dependency or unused component collection was added.

The known partial-slice differences from r3 remain: placeholder title/status, dimmed unavailable actions, no undo/redo/notification icons or Run shortcut, and the starter body instead of workspace regions. Desktop has the starter's vertical scrollbar (1425px content width inside 1440px viewport). The compact header wraps; this is containment, not a mobile graph-editor design. Later workspace, execution and Playwright tasks remain pending.
