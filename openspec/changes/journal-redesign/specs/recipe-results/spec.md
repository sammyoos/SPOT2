## ADDED Requirements

### Requirement: Result order
Players SHALL be able to order potions by most effects, fewest effects or most recipes. The default SHALL be most effects.

#### Scenario: Default order
- **WHEN** the player has not chosen an order
- **THEN** potions with more effects are listed before potions with fewer

### Requirement: Show more on request
The tool SHALL first show a limited number of potions, and of recipes per potion, and SHALL let players reveal all the rest in steps.

#### Scenario: Potion with many recipes
- **WHEN** a potion has more recipes than are shown
- **THEN** the player can reveal more until all are shown

#### Scenario: Search changes
- **WHEN** the player changes any filter or selection
- **THEN** results return to the first potions

### Requirement: Recipe and potion counts
The tool SHALL show how many recipes match and how many different potions they produce.

#### Scenario: Several recipes for one potion
- **WHEN** 13 recipes match and all produce the same effects
- **THEN** the tool reports 13 recipes and 1 potion

## MODIFIED Requirements

### Requirement: Recipe summary
Matching recipes SHALL be grouped by the potion they produce. Each potion SHALL show the names of all its effects, whether each effect is beneficial or harmful, and how many recipes produce it. Each recipe SHALL show the names of all its ingredients.

#### Scenario: Reading a recipe
- **WHEN** a recipe is displayed
- **THEN** its ingredients and effects are all visible without further action

#### Scenario: Same effects
- **WHEN** two matching recipes produce exactly the same effects
- **THEN** they are listed under one potion


## REMOVED Requirements

### Requirement: Paged results
**Reason**: Grouping by potion makes the list short enough to extend in place.
**Migration**: Players reveal more potions or recipes on request.

### Requirement: Match count
**Reason**: Replaced by separate recipe and potion counts, since results are no longer paged.
**Migration**: None needed.
