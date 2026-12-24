## ADDED Requirements

### Requirement: Official Creations coverage
The catalog SHALL contain every alchemy ingredient added by the official Creations included free with Skyrim Special Edition: Fishing, Rare Curios, Saints & Seducers and Survival Mode. Each SHALL be classified under the Creation that adds it.

#### Scenario: Ingredient totals by Creation
- **WHEN** the catalog is counted by Creation
- **THEN** it contains 9 Fishing, 51 Rare Curios and 6 Saints & Seducers ingredients, and none for Survival Mode, which adds none

#### Scenario: Out of scope content
- **WHEN** a player looks for an ingredient from a paid Creation, or for the unused Healing Salts
- **THEN** it is not in the catalog

## MODIFIED Requirements

### Requirement: Core game ingredient coverage
The catalog SHALL contain every alchemy ingredient from base Skyrim, Dawnguard, Hearthfire and Dragonborn, including quest ingredients and those added by free patches.

#### Scenario: Ingredient totals by content pack
- **WHEN** the catalog is counted by content pack
- **THEN** it contains 96 Base Skyrim, 5 Dawnguard, 2 Hearthfire and 11 Dragonborn ingredients, 114 in total

#### Scenario: No duplicates
- **WHEN** ingredient names are compared
- **THEN** every name is unique

### Requirement: Effect classification
The catalog SHALL contain all 60 effects those ingredients can produce, and SHALL classify each effect as either positive (beneficial) or negative (non-beneficial).

#### Scenario: Beneficial effect
- **WHEN** Restore Health is inspected
- **THEN** it is classified as positive

#### Scenario: Non-beneficial effect
- **WHEN** Damage Health is inspected
- **THEN** it is classified as negative
