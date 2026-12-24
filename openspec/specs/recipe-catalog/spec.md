# recipe-catalog Specification

## Purpose
Defines which ingredient combinations count as recipes, which effects they produce, and how a recipe is classified as positive, negative or mixed.

## Requirements

### Requirement: Recipe size
A recipe SHALL combine either two or three different ingredients.

#### Scenario: Both sizes available
- **WHEN** the recipe catalog is inspected
- **THEN** it contains both two-ingredient and three-ingredient recipes and no other size

### Requirement: Recipe effects
A recipe SHALL have exactly the effects that are shared by at least two of its ingredients.

#### Scenario: Two-ingredient recipe
- **WHEN** Blue Mountain Flower and Wheat are combined
- **THEN** the effects are Fortify Health and Restore Health

#### Scenario: Three-ingredient recipe
- **WHEN** Bear Claws, Charred Skeever Hide and Wheat are combined
- **THEN** the effects are Fortify Health, Restore Health and Restore Stamina

### Requirement: Complete two-ingredient recipes
The catalog SHALL contain every pair of ingredients that shares at least one effect, and no pair that shares none.

#### Scenario: Pair without a shared effect
- **WHEN** two ingredients have no effect in common
- **THEN** the pair is not listed as a recipe

### Requirement: Complete useful three-ingredient recipes
The catalog SHALL contain every three-ingredient combination that produces more effects than any two of its ingredients produce together.

#### Scenario: Third ingredient adds an effect
- **WHEN** adding a third ingredient gives more effects than each pair within the combination
- **THEN** the three-ingredient recipe is listed

### Requirement: Recipe nature
Each recipe SHALL be classified as positive when all its effects are positive, negative when all are negative, and mixed otherwise.

#### Scenario: Mixed recipe
- **WHEN** a recipe has at least one positive and at least one negative effect
- **THEN** it is classified as mixed

### Requirement: No redundant three-ingredient recipes
The catalog SHALL NOT contain a three-ingredient recipe that produces no more effects than some two of its ingredients produce together.

#### Scenario: Third ingredient adds nothing
- **WHEN** Abecean Longfin, Beehive Husk and Hawk Feathers are considered
- **THEN** the combination is not listed, because Beehive Husk and Hawk Feathers alone produce the same effects

#### Scenario: Core game totals
- **WHEN** recipes using only core game ingredients are counted
- **THEN** there are 1,861 two-ingredient and 35,368 three-ingredient recipes
