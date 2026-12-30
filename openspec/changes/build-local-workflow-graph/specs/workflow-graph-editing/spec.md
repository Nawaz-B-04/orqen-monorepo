# Spec Delta

## Purpose

Let a guest build and revise a local workflow graph with distinct node instances, structurally valid directed connections and consistent deletion cleanup, without requiring accounts or execution.

## ADDED Requirements

### Requirement: Create distinct node instances
Activating an available library entry SHALL create and select a new instance with its own identity and default preview metadata. Repeated activation SHALL create distinct instances of the same type. New instances SHALL appear within the current canvas view without resetting existing positions or viewport navigation.

#### Scenario: Add two HTTP nodes
- **GIVEN** the guest can see HTTP Request in the library
- **WHEN** they activate it twice by pointer or keyboard
- **THEN** two separate HTTP nodes are added and the second is selected
- **AND** each is independently movable/inspectable, with no request executed or invented configured URL

#### Scenario: Add after navigation or filtering
- **GIVEN** the canvas has been panned/zoomed and the library is title-filtered
- **WHEN** the guest activates a matching entry
- **THEN** the new instance is visible in the current canvas view and existing nodes/edges/search remain intact

### Requirement: Structural connection rules
A connection SHALL join an existing supported output to an existing supported input. The editor SHALL reject missing endpoints, unsupported/reversed handles, self-links, duplicate links, a second incoming link to an occupied input and links introducing a directed cycle. One output SHALL support multiple distinct targets. Invalid attempts SHALL leave the graph unchanged and expose a useful reason.

#### Scenario: Connect two HTTP nodes
- **GIVEN** HTTP nodes A and B have no connection between them and B's input is free
- **WHEN** the guest drags from A's output to B's input
- **THEN** one directional edge is added and remains attached when either node moves

#### Scenario: Reject invalid endpoint or duplicate
- **GIVEN** A is connected to B
- **WHEN** a self-link, duplicate A-to-B link, occupied-input link, missing endpoint or unsupported/reversed handle is proposed
- **THEN** no node or edge changes and a corresponding rejection reason is available

#### Scenario: Reject a cycle
- **GIVEN** A connects to B and B connects to C
- **WHEN** C's output is connected to A's free input
- **THEN** the new link is rejected as cyclic and the original graph remains intact

#### Scenario: Permit fan-out
- **GIVEN** A connects to B and C has a free input
- **WHEN** A's output is connected to C's input
- **THEN** both outgoing links exist without changing A-to-B

#### Scenario: Cancel on empty canvas
- **GIVEN** a handle drag is in progress
- **WHEN** the guest releases it on empty canvas
- **THEN** no connection or implicit node is created and no unrelated graph data changes

### Requirement: Single element selection and deletion
The guest SHALL be able to select one node or one edge at a time and delete it through an accessible inspector action or Delete while canvas focus is on that element. Node deletion SHALL remove incident edges and stale selection in the same update. Edge deletion SHALL preserve both endpoint nodes. Unrelated nodes, edges, positions and library search SHALL remain unchanged.

#### Scenario: Delete a connected selected node
- **GIVEN** A connects to B and B connects to C, and B is selected
- **WHEN** the guest deletes B
- **THEN** B and both incident edges disappear together
- **AND** A/C and their positions remain, inspector guidance replaces B's details, and focus remains on a visible control

#### Scenario: Delete a selected connection
- **GIVEN** A-to-B is selected
- **WHEN** the guest invokes Delete connection or presses Delete with focus on that edge
- **THEN** only that edge disappears and A/B remain available for inspection and reconnection

#### Scenario: Protect text-field editing
- **GIVEN** a node or edge is selected and the library search field contains text
- **WHEN** the guest presses Delete while editing that text
- **THEN** the text field handles the key and no graph element is removed

#### Scenario: Select edges by keyboard
- **GIVEN** a guest tabs to a named connection
- **WHEN** they activate it with Enter/Space
- **THEN** it becomes the single selected element and its source/target details and deletion action are accessible without an execution claim

### Requirement: Empty and local graph lifecycle
Deleting all nodes SHALL leave a usable empty canvas with add guidance and no dangling edges. Guests SHALL be able to add again. Graph edits SHALL stay local and unsaved; reloading SHALL restore the original sample. Run, editable configuration, export, reconnection and undo/redo SHALL remain unavailable.

#### Scenario: Empty graph and rebuild
- **GIVEN** all current nodes have been deleted
- **WHEN** the guest views the canvas and activates a library entry
- **THEN** empty guidance is replaced by a new selectable instance without a page reload
- **AND** no dangling edges or stale inspector content remain

#### Scenario: Reset unsaved edits
- **GIVEN** the guest has added, connected and deleted graph elements
- **WHEN** the page reloads
- **THEN** the original four-node/three-edge sample and empty selection return
- **AND** no account, storage write or external workflow request was required

### Requirement: Preserve inspection and containment
Existing title-only search, node dragging, read-only metadata inspection, selection clearing, focus distinction and viewport controls SHALL remain usable. At desktop and agreed compact viewports, graph/feedback/inspector controls SHALL remain contained and reachable without horizontal page overflow. Generic condition connections SHALL NOT imply configured branching or runnable workflows.

#### Scenario: Complete graph-editing journey
- **GIVEN** a guest opens the editor at 1440x900, 1024x768 or 390x844
- **WHEN** they add two HTTP nodes, connect them, move and inspect each, then delete one
- **THEN** the remaining graph is consistent, related controls/feedback remain reachable and search/viewport behavior still works
- **AND** the UI makes no saved/configured/executed claim
