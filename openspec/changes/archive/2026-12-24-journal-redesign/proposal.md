## Why
The app works but looks like a generic form, buries the ingredient picker below the filters, and lists tens of thousands of near-identical recipes. It is mostly used on a tablet beside the game.

## What Changes
- Present the app as an old alchemist's journal: a two-page spread when held sideways, one page when held upright.
- Add one search box that finds ingredients and effects by name.
- Group recipes by the potion (set of effects) they produce, with a choice of order.
- Show ingredient details as notes on any recipe, instead of only for selected ingredients.
- Replace numbered result pages with showing more on request.

## Capabilities
### New Capabilities
- `tablet-interface`: layout, touch and readability rules for tablet use.
### Modified Capabilities
- `recipe-results`: grouping, order, counts and showing more.
- `recipe-search`: finding choices by name.
- `ingredient-catalog`: where ingredient details appear.

## Impact
- Replaces the interface. The recipe rules, filters and data are unchanged.
- Adds two bundled fonts (IM Fell English and Alegreya).

## Decisions
- Agreed from a clickable mockup: the journal look, most effects first by default, and choices above recipes when upright.
- "Ingredients I have" is out of scope: players carry many ingredients, and keeping a list in sync would be tedious.
