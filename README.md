# SPOT2: Skyrim Potion Optimizer

Find Skyrim potion recipes by ingredient or effect: **https://sammyoos.github.io/SPOT2/**

It started as an easier way for friends and family to brew potions. It is laid out
as an old alchemist's journal and designed for a tablet beside the game.

- 180 ingredients from Skyrim, Dawnguard, Hearthfire, Dragonborn and the free
  Creations (Fishing, Rare Curios, Saints & Seducers), each of which can be turned
  on or off.
- Choosing an ingredient or effect leaves only the choices that still lead to a
  recipe.
- Filters for two or three ingredients, beneficial or harmful effects, and number
  of effects.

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
