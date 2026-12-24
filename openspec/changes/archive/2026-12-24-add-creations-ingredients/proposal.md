## Why
The goal is every ingredient from the core DLCs and updates. The core DLCs are complete, but the data comes from a 2016-era UESP snapshot, so it has nothing from the official Creations released since. Rare Curios alone is reported to add 51 ingredients.

## What Changes
- Add ingredients from the official Creations included free with Special Edition: Fishing, Rare Curios, Saints & Seducers and Survival Mode, wherever they add any.
- Let players include or exclude each of those Creations, as they can with the DLCs.
- Regenerate recipes from the larger ingredient list.

## Capabilities
### New Capabilities
None.
### Modified Capabilities
- `ingredient-catalog`: adds coverage of official Creations.
- `recipe-search`: adds a filter for each Creation and sets the defaults.
- `recipe-catalog`: updates the core game totals.

## Impact
- Source: UESP's Ingredients page, last edited 2 December 2026, saved by hand because UESP blocks automated fetches.
- Adds 67 ingredients (180 in total) and 5 effects (60 in total). Recipes grow to 133,851 with every Creation on.
- Shipping that many recipes would mean a multi-megabyte download, so the app now receives only the ingredients (23 KB) and works out the recipes on load.

## Decisions
- "Updates" means the Creations included free with Special Edition, not paid Anniversary Edition content.
- Creations are excluded by default, so players without them do not see recipes they cannot make.
- Aloe Vera Leaves, added by free patch 1.6.1130, counts as Base Skyrim.
- Healing Salts is left out: its UESP page says it is unused and an exact duplicate of Salt Pile.
- "Fortify Archery" on the source page is the same effect as Fortify Marksman.
