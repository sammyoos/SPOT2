import type { ContentPackId, RecipeDataset } from './recipe-data'

export type IngredientCountFilter = 'any' | 2 | 3
export type EffectCountFilter = 'any' | 1 | 2 | 3 | 4 | 5
export type RecipeNatureFilter = 'any' | 'positive' | 'negative'
export type PotionOrder = 'most-effects' | 'fewest-effects' | 'most-recipes'

export interface RecipeSearchOptions {
  enabledContentPacks: ReadonlySet<ContentPackId>
  selectedIngredientIds: ReadonlySet<number>
  selectedEffectIds: ReadonlySet<number>
  ingredientCount: IngredientCountFilter
  effectCount: EffectCountFilter
  nature: RecipeNatureFilter
}

export interface PotionMatch {
  potionId: number
  recipeIds: number[]
}

export interface RecipeSearchResult {
  recipeCount: number
  potions: PotionMatch[]
  availableIngredientIds: Set<number>
  availableEffectIds: Set<number>
}

export function searchRecipes(
  { ingredients, potions, recipes }: RecipeDataset,
  options: RecipeSearchOptions,
): RecipeSearchResult {
  const { ingredientCount, effectCount, nature } = options
  const requiredIngredients = [...options.selectedIngredientIds]
  const requiredEffects = [...options.selectedEffectIds]
  const allowedIngredients = ingredients.map(([, packId]) =>
    options.enabledContentPacks.has(packId),
  )
  const allowedPotions = potions.map(
    ([effectIds, natureId]) =>
      (effectCount === 'any' || effectIds.length === effectCount)
      && (nature === 'any' || natureId === (nature === 'positive' ? 0 : 1))
      && requiredEffects.every((id) => effectIds.includes(id)),
  )

  const matches = new Map<number, number[]>()
  const availableIngredientIds = new Set<number>()
  const availableEffectIds = new Set<number>()
  let recipeCount = 0

  for (let recipeId = 0; recipeId < recipes.length; recipeId += 1) {
    const [ingredientIds, potionId] = recipes[recipeId]

    if (
      !allowedPotions[potionId]
      || (ingredientCount !== 'any' && ingredientIds.length !== ingredientCount)
      || !ingredientIds.every((id) => allowedIngredients[id])
      || !requiredIngredients.every((id) => ingredientIds.includes(id))
    ) {
      continue
    }

    recipeCount += 1
    const recipeIds = matches.get(potionId)
    if (recipeIds) recipeIds.push(recipeId)
    else matches.set(potionId, [recipeId])
    for (const id of ingredientIds) availableIngredientIds.add(id)
  }

  for (const potionId of matches.keys()) {
    for (const id of potions[potionId][0]) availableEffectIds.add(id)
  }

  return {
    recipeCount,
    potions: [...matches].map(([potionId, recipeIds]) => ({ potionId, recipeIds })),
    availableIngredientIds,
    availableEffectIds,
  }
}

/** Ties go to beneficial, then harmful, then mixed; then to more recipes. */
export function sortPotions(
  matches: readonly PotionMatch[],
  { potions }: Pick<RecipeDataset, 'potions'>,
  order: PotionOrder,
): PotionMatch[] {
  const effectCount = ({ potionId }: PotionMatch) => potions[potionId][0].length
  const nature = ({ potionId }: PotionMatch) => potions[potionId][1]
  const byRecipes = (a: PotionMatch, b: PotionMatch) =>
    b.recipeIds.length - a.recipeIds.length

  return [...matches].sort((a, b) => {
    if (order === 'most-recipes') {
      return byRecipes(a, b) || effectCount(b) - effectCount(a)
    }
    const byEffects = effectCount(b) - effectCount(a)
    return (
      (order === 'most-effects' ? byEffects : -byEffects)
      || nature(a) - nature(b)
      || byRecipes(a, b)
    )
  })
}
