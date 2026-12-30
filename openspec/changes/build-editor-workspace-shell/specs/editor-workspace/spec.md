# Spec Delta

## Purpose
Provide a guest-accessible workspace for understanding the editor layout and inspecting clearly labeled sample content before graph editing and execution are introduced.

## ADDED Requirements

### Requirement: Searchable preview node library
The guest SHALL see Manual trigger, HTTP Request, Condition, Transform and Delay in a labeled preview library. Search SHALL match titles using a trimmed, case-insensitive literal query, following the owner's chosen scope. Searching SHALL NOT add or change workflow nodes.

#### Scenario: Initial library contents
- **WHEN** the guest opens the editor
- **THEN** all five catalog entries appear with their category and description
- **AND** a visible explanation identifies node creation as unavailable

#### Scenario: Match a title without case or surrounding-space sensitivity
- **WHEN** the guest searches for ` HTTP `
- **THEN** only HTTP Request remains visible
- **AND** canvas, inspector and output content remain unchanged

#### Scenario: Description-only text is outside current search scope
- **WHEN** the guest searches for `branch`, which occurs only in descriptive text
- **THEN** no title matches and the no-results presentation appears

### Requirement: Read-only sample workflow canvas
The canvas SHALL show four unexecuted sample nodes and three directional edges. Viewport navigation SHALL NOT edit the graph. Local position editing below supersedes the historical movement restriction; the separately approved node-inspection capability supersedes the no-selection and inspector-placeholder restrictions. Node/connection creation, deletion, reconnection and execution remain unavailable.

#### Scenario: View sample connections
- **GIVEN** a guest opens the editor
- **WHEN** the canvas finishes rendering
- **THEN** Manual trigger connects to Fetch profile, then Pick fields, then Is active?
- **AND** node types, technical summaries and preview/not-run labeling are readable
- **AND** output remains an explicitly labeled placeholder; inspector guidance or read-only node details follow the node-inspection capability after its approved increment

#### Scenario: Navigate without editing
- **GIVEN** the sample is visible
- **WHEN** the guest pans, zooms with the controls or fits the view
- **THEN** only the viewport changes and all four instance IDs/positions and three connections remain unchanged
- **WHEN** the guest attempts connection editing or Delete
- **THEN** no node or connection is changed, added or removed and no execution request occurs

#### Scenario: Fit in a compact stacked workspace
- **GIVEN** a 1024x768 or 390x844 viewport with stacked panels
- **WHEN** the guest views or fits the sample canvas
- **THEN** the diagram and labeled viewport controls stay contained within the canvas
- **AND** normal vertical page scrolling remains available

#### Scenario: Empty and cleared queries
- **WHEN** the query is empty or contains only whitespace
- **THEN** all five entries remain visible
- **WHEN** the guest clears an active search or reloads the page
- **THEN** all five entries appear again without persisted search state

#### Scenario: No literal matches
- **WHEN** the guest enters an unmatched query, including literal punctuation such as `[.*]`
- **THEN** a clear no-results message and search guidance appear
- **AND** no network request, regular-expression evaluation or graph mutation occurs

### Requirement: Local sample node position editing
After the owner-written dragging increment, the guest SHALL be able to move existing sample nodes by desktop pointer dragging. Moving a node SHALL preserve its identity/configuration and graph connections. Node additions, deletion, connection editing, configuration and execution remain unavailable.

#### Scenario: Move one node
- **GIVEN** the owner-written position-editing increment is implemented and the sample is loaded
- **WHEN** the guest drags Fetch profile to a different canvas position
- **THEN** only that instance's position changes and its connected edges follow its handles
- **AND** the four instance IDs, node configuration, three edge endpoints and other node positions remain unchanged

#### Scenario: Reset unsaved positions
- **GIVEN** the guest has moved a sample node
- **WHEN** the page is reloaded
- **THEN** original sample positions return with no saved-workflow claim, login requirement or backend request

#### Scenario: Viewport navigation after movement
- **GIVEN** the guest has moved a sample node
- **WHEN** they zoom, pan, fit the view or search the library
- **THEN** graph positions and connections remain unchanged by those actions
- **AND** stacked compact page scrolling and containment remain available

### Requirement: Accessible local library search
The search SHALL have an accessible label, controlled text value and visible keyboard focus. Updated result counts SHALL be announced politely. Preview rows SHALL remain readable list content without fake add/drag behavior.

#### Scenario: Search by keyboard
- **WHEN** the guest tabs to Search nodes and types a query
- **THEN** filtering updates without form submission or navigation
- **AND** focus remains on the search field and the result count is available to assistive technology

### Requirement: Guest workspace entry
The root route SHALL open the workspace without authentication, with a toolbar, node library, canvas region, configuration inspector, execution panel and status bar.

#### Scenario: Open without a session
- **GIVEN** a visitor has no account or session
- **WHEN** they open the root route
- **THEN** the workspace regions are available without a login redirect
- **AND** the temporary foundation welcome page is replaced

### Requirement: Approved visual presentation
The workspace SHALL follow the owner-approved Precision Workspace r3 reference for desktop structure, IBM Plex typography, semantic colors, flat library rows and the subtle 24px canvas grid.

#### Scenario: Desktop presentation
- **GIVEN** a 1440×900 viewport
- **WHEN** the guest opens the workspace
- **THEN** its regions follow the approved desktop arrangement
- **AND** inspector controls remain inside their panel and content remains readable

### Requirement: Honest sample content
The shell SHALL distinguish specimen workflow, configuration and output from real persisted workflows or execution. Unsupported actions SHALL be disabled with understandable explanations.

#### Scenario: Layout-only preview before specimen content
- **GIVEN** the current increment contains only workspace layout placeholders
- **WHEN** the guest opens the root route
- **THEN** the library, canvas, inspector, output and status regions are labeled as preview content
- **AND** no node count, saved-state claim or actual execution result is implied

#### Scenario: Inspect specimen content
- **WHEN** the guest views the sample graph and execution output
- **THEN** visible text identifies them as sample content that has not been executed
- **AND** the displayed success state and duration are not represented as an actual run

#### Scenario: Attempt a future action
- **WHEN** the guest encounters Run, Export, notification delivery, undo/redo, node creation/deletion or connection editing controls
- **THEN** unsupported actions are visibly unavailable with a nearby explanation
- **AND** no request, download, state mutation of the specimen graph or notification occurs

### Requirement: Panel visibility controls
The guest SHALL be able to hide and reopen the library, inspector and execution panel using labeled controls. Hiding a panel SHALL retain specimen content and unrelated panel state.

#### Scenario: Collapse and reopen execution
- **GIVEN** the execution panel is expanded
- **WHEN** the guest collapses it and reopens it
- **THEN** the canvas gains and releases the corresponding space
- **AND** the sample output and selected sample step remain unchanged

#### Scenario: Independent panel visibility
- **GIVEN** the desktop library and inspector are visible
- **WHEN** the guest hides and reopens the library
- **THEN** the inspector remains visible and the sample graph is unchanged

### Requirement: Keyboard-accessible shell controls
Active panel controls SHALL expose accessible names, visible focus and accurate expanded state, and SHALL operate with keyboard activation.

#### Scenario: Keyboard panel toggle
- **WHEN** the guest focuses a panel toggle and activates it with Enter or Space
- **THEN** the corresponding panel visibility changes and its expanded state is updated
- **AND** focus remains on a visible control

#### Scenario: Close from inside a panel
- **GIVEN** keyboard focus is on a panel's close control
- **WHEN** that control hides the panel
- **THEN** focus returns to the corresponding visible toolbar toggle

### Requirement: Narrow-window containment
The workspace SHALL adapt to narrower viewports without horizontal page overflow. Hidden panels SHALL remain reachable through visible toggles; no separate mobile graph-editing experience is required.

#### Scenario: Stacked layout-only placeholders
- **GIVEN** the workspace preview has not introduced panel-switching controls
- **WHEN** the viewport is narrower than 1200px
- **THEN** all placeholder regions appear in one column and remain reachable by vertical scrolling
- **AND** technical content scrolls within its region without widening the page

#### Scenario: Compact window
- **GIVEN** a 1024×768 viewport
- **WHEN** the guest opens the workspace and switches between library and inspector
- **THEN** those panels remain reachable and at most one side panel occupies the compact content area
- **AND** the toolbar and execution toggle remain reachable without horizontal page scrolling

#### Scenario: Very narrow viewing
- **GIVEN** a 390×844 viewport
- **WHEN** the guest opens the shell
- **THEN** the page fits the viewport width and retains access to panel controls
- **AND** any wide sample graph or technical content scrolls within its own region instead of widening the page

### Requirement: Local-only specimen
The workspace SHALL use synthetic sample content and SHALL NOT read credentials, call external workflow APIs or persist sample state as user data.

#### Scenario: Reload the shell
- **WHEN** the guest reloads after changing panel visibility
- **THEN** the initial shell state returns without a saved-workflow claim
- **AND** no application credential, real recipient or backend integration is required
