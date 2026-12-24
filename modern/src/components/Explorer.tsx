import { useMemo, useRef, useState } from 'react'
import {
  defaultContentPackIds,
  type ContentPackId,
  type RecipeDataset,
} from '../data/recipe-data'
import {
  searchRecipes,
  sortPotions,
  type PotionOrder,
  type RecipeSearchOptions,
} from '../data/recipe-search'
import { ChoicesPage } from './ChoicesPage'
import { Filters } from './Filters'
import { PotionList } from './PotionList'

const EMPTY_SEARCH: RecipeSearchOptions = {
  enabledContentPacks: new Set(defaultContentPackIds),
  selectedIngredientIds: new Set(),
  selectedEffectIds: new Set(),
  ingredientCount: 'any',
  effectCount: 'any',
  nature: 'any',
}

function toggled<Id>(ids: ReadonlySet<Id>, id: Id): Set<Id> {
  const next = new Set(ids)
  if (!next.delete(id)) next.add(id)
  return next
}

const plural = (count: number, noun: string) =>
  `${count.toLocaleString('en-US')} ${noun}${count === 1 ? '' : 's'}`

export function Explorer({ dataset }: { dataset: RecipeDataset }) {
  const [search, setSearch] = useState(EMPTY_SEARCH)
  const [order, setOrder] = useState<PotionOrder>('most-effects')
  // Counts changes, so that the results start again from the top after each.
  const [revision, setRevision] = useState(0)
  const resultsPage = useRef<HTMLElement>(null)

  const result = useMemo(() => searchRecipes(dataset, search), [dataset, search])
  const potions = useMemo(
    () => sortPotions(result.potions, dataset, order),
    [result, dataset, order],
  )

  function restartResults() {
    setRevision((current) => current + 1)
    if (resultsPage.current) resultsPage.current.scrollTop = 0
  }

  function change(changes: Partial<RecipeSearchOptions>) {
    setSearch((current) => ({ ...current, ...changes }))
    restartResults()
  }

  function togglePack(id: ContentPackId) {
    const enabledContentPacks = toggled(search.enabledContentPacks, id)
    change({
      enabledContentPacks,
      selectedIngredientIds: new Set(
        [...search.selectedIngredientIds].filter((ingredientId) =>
          enabledContentPacks.has(dataset.ingredients[ingredientId][1]),
        ),
      ),
    })
  }

  return (
    <div className="desk">
      <main className="book">
        <ChoicesPage
          dataset={dataset}
          search={search}
          result={result}
          onToggleIngredient={(id) =>
            change({ selectedIngredientIds: toggled(search.selectedIngredientIds, id) })
          }
          onToggleEffect={(id) =>
            change({ selectedEffectIds: toggled(search.selectedEffectIds, id) })
          }
          onReset={() => {
            setSearch(EMPTY_SEARCH)
            restartResults()
          }}
        />
        <section
          className="page page-right"
          aria-label="Recipes"
          ref={resultsPage}
        >
          <Filters
            dataset={dataset}
            search={search}
            onChange={change}
            onTogglePack={togglePack}
          />
          <div className="summary">
            <div role="status">
              <h2>{plural(result.recipeCount, 'recipe')}</h2>
              <p>{plural(potions.length, 'different potion')}</p>
            </div>
            <label>
              <span className="field-label">Order</span>
              <select
                value={order}
                onChange={(event) => {
                  setOrder(event.currentTarget.value as PotionOrder)
                  restartResults()
                }}
              >
                <option value="most-effects">Most effects first</option>
                <option value="fewest-effects">Fewest effects first</option>
                <option value="most-recipes">Most ways to brew</option>
              </select>
            </label>
          </div>
          <PotionList dataset={dataset} potions={potions} key={revision} />
          <p className="credit">
            Ingredient data from{' '}
            <a href="https://en.uesp.net/wiki/Skyrim:Ingredients">UESP</a>, under
            CC BY-SA 2.5. Fan-made; not affiliated with Bethesda.
          </p>
        </section>
      </main>
    </div>
  )
}
