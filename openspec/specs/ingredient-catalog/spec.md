# ingredient-catalog Specification

## Purpose
Defines which Skyrim alchemy ingredients and effects the tool knows about, and how each one is classified, so that players can trust the catalog to be complete.

## Requirements

### Requirement: Core game ingredient coverage
The catalog SHALL contain every alchemy ingredient from base Skyrim, Dawnguard, Hearthfire and Dragonborn, including quest ingredients and those added by free patches.

#### Scenario: Ingredient totals by content pack
- **WHEN** the catalog is counted by content pack
- **THEN** it contains 96 Base Skyrim, 5 Dawnguard, 2 Hearthfire and 11 Dragonborn ingredients, 114 in total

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
The catalog SHALL contain all 60 effects those ingredients can produce, and SHALL classify each effect as either positive (beneficial) or negative (non-beneficial).

#### Scenario: Beneficial effect
- **WHEN** Restore Health is inspected
- **THEN** it is classified as positive

#### Scenario: Non-beneficial effect
- **WHEN** Damage Health is inspected
- **THEN** it is classified as negative

### Requirement: Official Creations coverage
The catalog SHALL contain every alchemy ingredient added by the official Creations included free with Skyrim Special Edition: Fishing, Rare Curios, Saints & Seducers and Survival Mode. Each SHALL be classified under the Creation that adds it.

#### Scenario: Ingredient totals by Creation
- **WHEN** the catalog is counted by Creation
- **THEN** it contains 9 Fishing, 51 Rare Curios and 6 Saints & Seducers ingredients, and none for Survival Mode, which adds none

#### Scenario: Out of scope content
- **WHEN** a player looks for an ingredient from a paid Creation, or for the unused Healing Salts
- **THEN** it is not in the catalog

### Requirement: Recipe notes
For each ingredient in a displayed recipe, the tool SHALL show on request its four effects, base value, weight, where to find it, merchant availability and content pack. Merchant availability SHALL be shown as unknown when the source does not give it.

#### Scenario: View notes on a recipe
- **WHEN** the player opens the notes of a recipe with Abecean Longfin
- **THEN** the details of each of its ingredients are shown, including that Abecean Longfin is collected by catching Abecean Longfin fish

#### Scenario: Merchant availability not in the source
- **WHEN** the player opens the notes of a recipe with Netch Jelly
- **THEN** its merchant availability is shown as unknown
