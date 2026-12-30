# Spec Delta

## Purpose

Let guests select a sample workflow node and inspect its existing metadata without changing configuration or executing the workflow.

## ADDED Requirements

### Requirement: Single-node selection
The guest SHALL be able to select one sample node at a time. Selection SHALL be visibly distinguishable from keyboard focus and SHALL NOT select edges.

#### Scenario: Select and switch nodes
- **GIVEN** the guest workspace contains the sample graph
- **WHEN** the guest clicks Fetch profile and then Pick fields
- **THEN** only Pick fields is selected
- **AND** its inspector shows its title, type label and summary rather than Fetch profile's data

#### Scenario: Repeat selection
- **GIVEN** Fetch profile is selected
- **WHEN** the guest clicks Fetch profile again
- **THEN** it remains the only selected node and its displayed metadata remains unchanged

### Requirement: Read-only inspection
The inspector SHALL display the selected node's existing title, type label and complete summary as read-only sample data. It SHALL NOT expose editable configuration or claim that a workflow has run.

#### Scenario: Inspect each sample kind
- **GIVEN** the guest selects each of Manual trigger, Fetch profile, Pick fields and Is active? in turn
- **WHEN** the inspector updates
- **THEN** it displays that node's existing metadata without inventing request settings, outputs or execution status
- **AND** no editing, request or workflow run occurs

#### Scenario: Long summary
- **GIVEN** selected sample metadata contains a long unbroken summary
- **WHEN** the inspector displays it
- **THEN** the complete value remains available by wrapping or local scrolling without widening the page

### Requirement: Clear and empty selection
An unselected or unavailable node SHALL produce guidance to select a node, with no stale metadata. Clicking empty canvas or pressing Escape while focus is within the canvas SHALL clear selection without hiding the inspector.

#### Scenario: Initial empty inspector
- **WHEN** a guest opens the editor
- **THEN** no node is selected and the inspector provides selection guidance

#### Scenario: Clear selected node
- **GIVEN** a node is selected
- **WHEN** the guest clicks empty canvas or presses Escape with focus inside the canvas
- **THEN** no node is selected and the inspector replaces the previous details with guidance

#### Scenario: Unavailable identity
- **GIVEN** the selected identity does not correspond to a current node
- **WHEN** the inspector renders
- **THEN** it displays guidance rather than stale details or a runtime error

### Requirement: Keyboard selection
Sample nodes SHALL have accessible names and visible keyboard focus. Enter or Space on a focused node SHALL select it without moving it or forcing focus into the inspector. Escape within the canvas SHALL clear selection while retaining visible focus.

#### Scenario: Inspect using keyboard
- **GIVEN** the guest tabs to Fetch profile
- **WHEN** the guest presses Enter or Space
- **THEN** Fetch profile becomes selected and its details are available in the labeled inspector
- **AND** its position and keyboard focus remain unchanged

#### Scenario: Clear without losing focus
- **GIVEN** keyboard focus is on a selected node
- **WHEN** the guest presses Escape
- **THEN** selection clears, node focus remains visible and the inspector shows guidance

### Requirement: Preserve the local editor contract
Inspection SHALL remain guest-first and local. Selection SHALL NOT change graph topology, node configuration, library search semantics or saved state. Node dragging and attached edges SHALL continue to work; viewport navigation and library search SHALL preserve selection. Reload SHALL reset selection and positions.

#### Scenario: Move selected node
- **GIVEN** Fetch profile is selected
- **WHEN** the guest drags it
- **THEN** only its position changes, its edges stay attached and its inspector remains accurate
- **AND** node identities, metadata and edge topology remain unchanged

#### Scenario: Navigate and search
- **GIVEN** a node is selected and has been moved
- **WHEN** the guest zooms, pans, fits the view or searches and clears the node library
- **THEN** the selection and moved positions persist, and search continues matching titles only

#### Scenario: Unsupported graph actions
- **GIVEN** a node is selected
- **WHEN** the guest presses Delete or attempts a connection edit
- **THEN** node count, edge count and topology remain unchanged

#### Scenario: Reload resets local state
- **GIVEN** the guest has selected and moved a sample node
- **WHEN** the page reloads
- **THEN** initial sample positions and empty selection return without a saved-workflow claim
- **AND** inspection has required no login, backend request or persistence

### Requirement: Inspector containment
The inspector SHALL preserve the existing desktop layout and compact stacking. Its empty and selected states SHALL remain reachable at 1440x900, 1024x768 and 390x844 without horizontal page overflow.

#### Scenario: Inspect in compact view
- **GIVEN** the editor is viewed at 1024x768 or 390x844
- **WHEN** the guest selects a node and scrolls to the inspector
- **THEN** the selected metadata is reachable in the stacked inspector without a new drawer or panel toggle
