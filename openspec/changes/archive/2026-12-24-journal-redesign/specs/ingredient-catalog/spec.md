## ADDED Requirements

### Requirement: Recipe notes
For each ingredient in a displayed recipe, the tool SHALL show on request its four effects, base value, weight, where to find it, merchant availability and content pack. Merchant availability SHALL be shown as unknown when the source does not give it.

#### Scenario: View notes on a recipe
- **WHEN** the player opens the notes of a recipe with Abecean Longfin
- **THEN** the details of each of its ingredients are shown, including that Abecean Longfin is collected by catching Abecean Longfin fish

#### Scenario: Merchant availability not in the source
- **WHEN** the player opens the notes of a recipe with Netch Jelly
- **THEN** its merchant availability is shown as unknown

## REMOVED Requirements

### Requirement: Ingredient details
**Reason**: Details now appear with recipes, where players need them.
**Migration**: Open the notes of any recipe.
