# ingredient-catalog Specification

## Purpose
Defines which Skyrim alchemy ingredients and effects the tool knows about, and how each one is classified, so that players can trust the catalog to be complete.

## Requirements

### Requirement: Core game ingredient coverage
The catalog SHALL contain every alchemy ingredient from base Skyrim, Dawnguard, Hearthfire and Dragonborn, including quest ingredients.

#### Scenario: Ingredient totals by content pack
- **WHEN** the catalog is counted by content pack
- **THEN** it contains 95 Base Skyrim, 5 Dawnguard, 2 Hearthfire and 11 Dragonborn ingredients, 113 in total

#### Scenario: No duplicates
- **WHEN** ingredient names are compared
- **THEN** every name is unique

### Requirement: Content pack classification
Each ingredient SHALL belong to exactly one content pack, the one that introduced it.

#### Scenario: DLC ingredient
- **WHEN** a player looks for Hawk's Egg
- **THEN** it is classified as Hearthfire

### Requirement: Ingredient effects
Each ingredient SHALL have exactly four distinct effects drawn from the effect catalog.

#### Scenario: Four effects
- **WHEN** any ingredient is inspected
- **THEN** it has four different effects

### Requirement: Effect classification
The catalog SHALL contain all 55 effects those ingredients can produce, and SHALL classify each effect as either positive (beneficial) or negative (non-beneficial).

#### Scenario: Beneficial effect
- **WHEN** Restore Health is inspected
- **THEN** it is classified as positive

#### Scenario: Non-beneficial effect
- **WHEN** Damage Health is inspected
- **THEN** it is classified as negative
