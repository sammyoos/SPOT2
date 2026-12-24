## Why
929 of the 34,917 three-ingredient recipes contain an ingredient that adds nothing: two of the three already produce every effect. For example, Abecean Longfin + Beehive Husk + Hawk Feathers gives the same effects as Beehive Husk + Hawk Feathers. The legacy generator meant to drop these, but it compared each combination with only two of its three pairs.

## What Changes
- Drop three-ingredient recipes that produce no more effects than one of their pairs.
- Recipe total goes from 36,731 to 35,802 (1,814 two-ingredient and 33,988 three-ingredient).

## Capabilities
### New Capabilities
None.
### Modified Capabilities
- `recipe-catalog`: adds a rule excluding redundant three-ingredient recipes.

## Impact
- Recipe data generation, the generated dataset, and tests that assert the current totals.
