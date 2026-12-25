## ADDED Requirements

### Requirement: Ingredients and effects tabs
The tool SHALL show the ingredients list and the effects list as two tabs that are both always visible, with the open tab joined to its list and the other clearly behind it.

#### Scenario: Switch lists
- **WHEN** the player taps the Effects tab
- **THEN** the effects list replaces the ingredients list and the Effects tab is shown as open

#### Scenario: See that there is another list
- **WHEN** the ingredients list is open
- **THEN** the Effects tab is visible as a separate raised tab with its viable count
