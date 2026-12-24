## ADDED Requirements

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
