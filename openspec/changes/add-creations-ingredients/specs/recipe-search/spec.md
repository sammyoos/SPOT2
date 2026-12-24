## ADDED Requirements

### Requirement: Creations filter
Players SHALL be able to include or exclude each Creation that adds ingredients, independently of the DLCs and of each other. Creations SHALL be excluded by default.

#### Scenario: Default search
- **WHEN** the player has not included any Creation
- **THEN** no matching recipe or available ingredient comes from a Creation

#### Scenario: Include one Creation
- **WHEN** the player includes Rare Curios only
- **THEN** Rare Curios ingredients become available and other Creations stay excluded

## MODIFIED Requirements

### Requirement: Content pack filter
Players SHALL be able to include or exclude each content pack independently, with base Skyrim and the DLCs included by default. Recipes using any ingredient from an excluded pack SHALL NOT match.

#### Scenario: Exclude a DLC
- **WHEN** the player excludes Dragonborn
- **THEN** no matching recipe or available ingredient comes from Dragonborn

#### Scenario: Excluded pack had a selected ingredient
- **WHEN** the player excludes a pack that contains a required ingredient
- **THEN** that ingredient is no longer required

### Requirement: Reset
Players SHALL be able to return all filters and selections to their defaults in one action.

#### Scenario: Reset everything
- **WHEN** the player uses Reset
- **THEN** base Skyrim and the DLCs are included, Creations are excluded, nothing is selected, and all filters return to any
