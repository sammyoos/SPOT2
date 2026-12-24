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
- `recipe-search`: adds a filter for each Creation.

## Impact
- Needs a new, verified ingredient source. UESP blocks automated fetches, so its pages have to be saved by hand. Fandom refuses them too. GameRant lists effects for the 51 Rare Curios ingredients, but none for Fishing or Saints & Seducers, and uses different effect names.
- **Blocked** until that source is available.
- Data format, generation and validation currently allow only four content packs.
- More recipes means a larger download, which affects `set-load-time-budget`.

## Decisions
- "Updates" means the Creations included free with Special Edition, not paid Anniversary Edition content.
- Creations are excluded by default, so players without them do not see recipes they cannot make.
