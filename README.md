# SPOT2: Skyrim Potion Optimizer

Find Skyrim potion recipes by ingredient or effect: **https://sammyoos.github.io/SPOT2/**

![The journal open at the ingredients list, with recipes on the facing page](docs/screenshot.png)

It started as an easier way for friends and family to brew potions. It looks like an
old alchemist's journal and is designed for a tablet beside the game: held sideways,
your choices are on the left page and the recipes on the right; held upright, the
recipes follow the choices.

## Using it

1. **Choose what you need or hold.** Switch between the ingredients list and the
   effects list, or type part of a name to search both. Choose as many as you like;
   tap a chosen one to remove it.
2. **Narrow it down.** Only choices that can still lead to a recipe stay in the lists,
   with a count of how many are left. You can also filter by:
   - two ingredients, three, or either
   - beneficial effects only, harmful only, or any
   - number of effects, from one to five
   - content packs
3. **Pick a recipe.** Recipes with the same effects are grouped as one potion, with
   every way to brew it. **Notes** on a recipe shows where to find each ingredient, its
   effects, value, weight and merchants.

**Reset all** starts again.

## What it covers

| Content pack | Ingredients | On at first |
| --- | ---: | :---: |
| Skyrim | 96 | Yes |
| Dawnguard | 5 | Yes |
| Hearthfire | 2 | Yes |
| Dragonborn | 11 | Yes |
| Fishing | 9 | |
| Rare Curios | 51 | |
| Saints & Seducers | 6 | |

That gives 37,229 recipes for 1,823 different potions at first, and 133,851 recipes
with everything on. Ingredients from paid Creations are not included.

A two-ingredient recipe is listed when the ingredients share an effect. A
three-ingredient recipe is listed only when it has more effects than any two of its
ingredients would give, so nothing is wasted.

## Development

Needs Node 24 or later. Built with React, TypeScript and Vite.

```sh
npm install
npm run dev            # add -- --host to open it from a tablet on the same network
npm run lint
npm test
npm run test:perf      # needs desktop Chrome; set CHROME_PATH if it is not found
npm run build
```

`test:perf` fails if the first recipes take more than 0.9 seconds to appear on
average, or a search change more than 100 ms.

Every pull request runs these checks. Merging to `master` runs them again and then
deploys to GitHub Pages.

## Requirements

Requirements are kept with [OpenSpec](https://github.com/Fission-AI/OpenSpec) in
[`openspec/specs`](openspec/specs). Propose a change there before building it.

## Ingredient data

`npm run data:prepare` extracts the ingredients from the saved UESP page in
`source_data/` into `public/data/ingredients.json`. The app works out every recipe
from them when it loads.

UESP blocks automated downloads. To update the data, save
https://en.uesp.net/wiki/Skyrim:Ingredients from a browser, point
`scripts/prepare-data.mjs` at it, and review the expected counts.

Ingredient data is from [UESP](https://en.uesp.net/wiki/Skyrim:Ingredients), under
CC BY-SA 2.5. This is a fan-made tool, not affiliated with Bethesda.

The original 2016 site and its data pipeline are in the git history, up to commit
`c46194a`.
