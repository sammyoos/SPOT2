# recipe-results Specification

## Purpose
Defines how matching recipes are presented, so that players can read, count and page through anything from zero to tens of thousands of results.

## Requirements

### Requirement: Recipe summary
Each displayed recipe SHALL show the names of all its ingredients, the names of all its effects, and whether it is positive, negative or mixed.

#### Scenario: Reading a recipe
- **WHEN** a recipe is displayed
- **THEN** its ingredients, effects and nature are all visible without further action

### Requirement: Match count
The tool SHALL show the total number of matching recipes and which range is currently displayed.

#### Scenario: First page of many
- **WHEN** 127 recipes match and the first page is displayed
- **THEN** the tool reports recipes 1–50 of 127

### Requirement: Paged results
The tool SHALL display at most 50 recipes at a time and SHALL let players page through all matching recipes.

#### Scenario: Partial last page
- **WHEN** 127 recipes match and the player goes to page 3
- **THEN** the last 27 recipes are displayed

#### Scenario: Search changes
- **WHEN** the player changes any filter or selection
- **THEN** results return to the first page

### Requirement: No matches
When no recipe matches, the tool SHALL say so and suggest how to broaden the search.

#### Scenario: Empty result
- **WHEN** no recipe satisfies the current search
- **THEN** the player is told to remove a selection or adjust a filter
