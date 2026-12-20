## ADDED Requirements

### Requirement: Guest application entry
The application SHALL provide a readable root page without requiring an account.

#### Scenario: Open as a guest
- **GIVEN** the frontend is running and the visitor has no session
- **WHEN** the visitor requests the root route
- **THEN** the application responds successfully with the project name and a clear foundation status
- **AND** it does not redirect to login

### Requirement: Honest capability presentation
The starter page SHALL distinguish planned workflow features from implemented functionality.

#### Scenario: Editor is not implemented
- **GIVEN** only the frontend foundation is implemented
- **WHEN** the guest reads the starter page
- **THEN** graph editing, execution and saving are described as upcoming
- **AND** no active-looking run or save controls promise unavailable behavior

### Requirement: Responsive and accessible entry
The root page SHALL use semantic content and remain readable on narrow viewports without depending on externally hosted fonts.

#### Scenario: Narrow viewport
- **GIVEN** a viewport 320 CSS pixels wide
- **WHEN** the guest opens the root page
- **THEN** content fits the available width and remains readable

#### Scenario: External font service unavailable
- **GIVEN** no external font service is reachable
- **WHEN** the application builds and renders
- **THEN** system fonts provide the page typography
