## ADDED Requirements

### Requirement: Creations filter
Players SHALL be able to include or exclude each Creation that adds ingredients, independently of the DLCs and of each other. Creations SHALL be excluded by default.

#### Scenario: Default search
- **WHEN** the player has not included any Creation
- **THEN** no matching recipe or available ingredient comes from a Creation

#### Scenario: Include one Creation
- **WHEN** the player includes Rare Curios only
- **THEN** Rare Curios ingredients become available and other Creations stay excluded
