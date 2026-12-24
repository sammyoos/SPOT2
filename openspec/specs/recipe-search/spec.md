# recipe-search Specification

## Purpose
Lets players narrow the recipe catalog by content pack, ingredients, effects, recipe size, effect count and effect nature, while offering only choices that can still lead to a recipe.

## Requirements

### Requirement: Content pack filter
Players SHALL be able to include or exclude each content pack independently, with base Skyrim and the DLCs included by default. Recipes using any ingredient from an excluded pack SHALL NOT match.

#### Scenario: Exclude a DLC
- **WHEN** the player excludes Dragonborn
- **THEN** no matching recipe or available ingredient comes from Dragonborn

#### Scenario: Excluded pack had a selected ingredient
- **WHEN** the player excludes a pack that contains a required ingredient
- **THEN** that ingredient is no longer required

### Requirement: Required ingredients
Players SHALL be able to select any number of required ingredients, and every matching recipe SHALL contain all of them.

#### Scenario: Two required ingredients
- **WHEN** the player selects two ingredients
- **THEN** every matching recipe contains both

### Requirement: Required effects
Players SHALL be able to select any number of required effects, and every matching recipe SHALL have all of them.

#### Scenario: Two required effects
- **WHEN** the player selects two effects
- **THEN** every matching recipe has both

### Requirement: Ingredient count filter
Players SHALL be able to limit recipes to two ingredients, three ingredients, or either. The default SHALL be either.

#### Scenario: Two ingredients only
- **WHEN** the player chooses two ingredients
- **THEN** every matching recipe has exactly two ingredients

#### Scenario: Either size
- **WHEN** the player chooses any count
- **THEN** both two-ingredient and three-ingredient recipes can match

### Requirement: Effect count filter
Players SHALL be able to limit recipes to exactly one, two, three, four or five effects, or allow any number. The default SHALL be any number.

#### Scenario: Exact effect count
- **WHEN** the player chooses three effects
- **THEN** every matching recipe has exactly three effects

### Requirement: Effect nature filter
Players SHALL be able to limit recipes to only positive effects, only negative effects, or any effects. The default SHALL be any effects.

#### Scenario: Only positive
- **WHEN** the player chooses only positive
- **THEN** no matching recipe has a negative effect

#### Scenario: Only negative
- **WHEN** the player chooses only negative
- **THEN** no matching recipe has a positive effect

#### Scenario: Any effects
- **WHEN** the player chooses any type
- **THEN** positive, negative and mixed recipes can all match

### Requirement: Filters combine
A recipe SHALL match only when it satisfies every active filter and selection at the same time.

#### Scenario: Several filters active
- **WHEN** the player sets a content pack, an effect, an ingredient count and a nature filter
- **THEN** every matching recipe satisfies all four

### Requirement: Only viable choices are offered
After any filter or selection changes, the tool SHALL offer as further choices only the ingredients and effects that appear in at least one matching recipe.

#### Scenario: Selecting an ingredient narrows both lists
- **WHEN** the player selects an ingredient
- **THEN** both the ingredient and effect choices shrink to those found in matching recipes

#### Scenario: Selecting an effect narrows both lists
- **WHEN** the player selects an effect
- **THEN** both the ingredient and effect choices shrink to those found in matching recipes

#### Scenario: Removing a selection
- **WHEN** the player removes a selection
- **THEN** choices that are viable again are offered again

### Requirement: Selections stay visible and removable
The tool SHALL show every selected ingredient and effect and let the player remove each one individually, even when no recipe matches.

#### Scenario: Remove a selection with no matches
- **WHEN** the current search has no matching recipes
- **THEN** the player can still see and remove each selection

### Requirement: Reset
Players SHALL be able to return all filters and selections to their defaults in one action.

#### Scenario: Reset everything
- **WHEN** the player uses Reset
- **THEN** base Skyrim and the DLCs are included, Creations are excluded, nothing is selected, and all filters return to any

### Requirement: Viable choice counts
The tool SHALL show how many ingredients and how many effects are viable under the current search, and SHALL update both counts whenever the search changes.

#### Scenario: Selection narrows the counts
- **WHEN** the player selects an ingredient
- **THEN** both counts change to the number of ingredients and effects found in matching recipes

### Requirement: Creations filter
Players SHALL be able to include or exclude each Creation that adds ingredients, independently of the DLCs and of each other. Creations SHALL be excluded by default.

#### Scenario: Default search
- **WHEN** the player has not included any Creation
- **THEN** no matching recipe or available ingredient comes from a Creation

#### Scenario: Include one Creation
- **WHEN** the player includes Rare Curios only
- **THEN** Rare Curios ingredients become available and other Creations stay excluded

### Requirement: Find choices by name
Players SHALL be able to type part of a name to find viable ingredients and effects from one search box, ignoring upper and lower case.

#### Scenario: Ingredient name
- **WHEN** the player types "whea"
- **THEN** Wheat is offered

#### Scenario: Match in the other list
- **WHEN** effects are listed and the typed text matches only ingredients
- **THEN** the matching ingredients are shown

#### Scenario: Choice made
- **WHEN** the player picks a found choice
- **THEN** it is selected and the search box is cleared
