## MODIFIED Requirements

### Requirement: No redundant three-ingredient recipes
The catalog SHALL NOT contain a three-ingredient recipe that produces no more effects than some two of its ingredients produce together.

#### Scenario: Third ingredient adds nothing
- **WHEN** Abecean Longfin, Beehive Husk and Hawk Feathers are considered
- **THEN** the combination is not listed, because Beehive Husk and Hawk Feathers alone produce the same effects

#### Scenario: Core game totals
- **WHEN** recipes using only core game ingredients are counted
- **THEN** there are 1,861 two-ingredient and 35,368 three-ingredient recipes
