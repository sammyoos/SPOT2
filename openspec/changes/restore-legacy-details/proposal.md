## Why
The original site showed two things the modern app does not: how many ingredients and effects are still viable (issue #7), and details for a selected ingredient, including where to find it.

## What Changes
- Show the number of viable ingredients and effects.
- Show a selected ingredient's effects, base value, weight, location, merchant availability and content pack.

## Capabilities
### New Capabilities
None.
### Modified Capabilities
- `recipe-search`: adds viable choice counts.
- `ingredient-catalog`: adds ingredient details.

## Impact
- The details exist in the legacy data but are stripped from the modern dataset, so adding them back increases the download.
- The saved UESP source has no merchant availability for the 11 Dragonborn ingredients, so the tool shows it as unknown.

## Decisions
- Both features are wanted.
