## ADDED Requirements

### Requirement: Ingredient details
For a selected ingredient, the tool SHALL show its four effects, base value, weight, where to find it, merchant availability and content pack. Merchant availability SHALL be shown as unknown when the source does not give it.

#### Scenario: View a selected ingredient
- **WHEN** the player selects Abecean Longfin
- **THEN** its details are shown, including that it is collected by catching Abecean Longfin fish

#### Scenario: Merchant availability not in the source
- **WHEN** the player selects Netch Jelly
- **THEN** merchant availability is shown as unknown
