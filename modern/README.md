# SPOT2 modern rebuild

This isolated Vite + React + TypeScript app does not replace or modify the
legacy site in the repository root.

```sh
npm install
npm run data:prepare
npm run dev
npm test
npm run test:perf
npm run build
```

`data:prepare` extracts ingredients from the saved UESP page in `source_data/`
into `public/data/ingredients.json`. UESP blocks automated fetches, so to update
the data, save https://en.uesp.net/wiki/Skyrim:Ingredients from a browser, point
the script at it and review the expected counts. The app works out all recipes
from the ingredients when it loads. The Vite build uses `/SPOT2/` as its base path
for GitHub Pages.

`test:perf` builds the app and checks it locally in desktop Chrome with a
broadband profile. It fails if the first recipes take more than 0.9 seconds to
appear on average, or if a search change takes more than 100 ms on average. Set
`CHROME_PATH` if Chrome is not in a standard location.

The interface is an old alchemist's journal, designed for tablets: two pages side
by side when held sideways, one page when upright. Recipes are grouped by the
potion they produce. Requirements are in `../openspec/specs/`.

Every pull request is tested by `.github/workflows/deploy.yml`. Merging to
`master` runs the same checks and then deploys to GitHub Pages.
