import { describe, expect, it } from 'vitest'
import type { RecipeDataset } from './recipe-data'
import {
  searchRecipes,
  sortPotions,
  type PotionOrder,
  type RecipeSearchResult,
} from './recipe-search'

const dataset: RecipeDataset = {
  ingredients: [
    ['Abecean Longfin', 0, [], 1, 0.1, '', null],
    ['Blue Mountain Flower', 0, [], 1, 0.1, '', null],
    ['Charred Skeever Hide', 1, [], 1, 0.1, '', null],
    ['Wheat', 2, [], 1, 0.1, '', null],
  ],
  effects: [
    ['Fortify Health', 0],
    ['Restore Health', 0],
    ['Damage Health', 1],
  ],
  potions: [
    [[0, 1], 0],
    [[0], 0],
    [[1, 2], 2],
    [[0, 1, 2], 2],
  ],
  recipes: [
    [[0, 1], 0],
    [[1, 2], 1],
    [[2, 3], 2],
    [[0, 1, 2], 3],
  ],
}

const recipeIdsOf = (result: RecipeSearchResult) =>
  result.potions.flatMap(({ recipeIds }) => recipeIds)

const allPacks = new Set([0, 1, 2, 3] as const)
const defaultOptions = {
  enabledContentPacks: allPacks,
  selectedIngredientIds: new Set<number>(),
  selectedEffectIds: new Set<number>(),
  ingredientCount: 'any' as const,
  effectCount: 'any' as const,
  nature: 'any' as const,
}

describe('searchRecipes', () => {
  it('narrows available items after an ingredient or effect is required', () => {
    const byIngredient = searchRecipes(dataset, {
      ...defaultOptions,
      selectedIngredientIds: new Set([3]),
    })
    const byEffect = searchRecipes(dataset, {
      ...defaultOptions,
      selectedEffectIds: new Set([2]),
    })

    expect(recipeIdsOf(byIngredient)).toEqual([2])
    expect([...byIngredient.availableIngredientIds]).toEqual([2, 3])
    expect([...byIngredient.availableEffectIds]).toEqual([1, 2])
    expect(recipeIdsOf(byEffect)).toEqual([2, 3])
    expect([...byEffect.availableIngredientIds].sort()).toEqual([0, 1, 2, 3])
    expect([...byEffect.availableEffectIds].sort()).toEqual([0, 1, 2])
  })

  it('combines content pack and independent recipe filters', () => {
    const results = searchRecipes(dataset, {
      ...defaultOptions,
      enabledContentPacks: new Set([0] as const),
      selectedIngredientIds: new Set([1]),
      selectedEffectIds: new Set([0]),
      ingredientCount: 2,
      effectCount: 2,
      nature: 'positive',
    })

    expect(recipeIdsOf(results)).toEqual([0])
    expect([...results.availableIngredientIds]).toEqual([0, 1])
  })

  it('returns no available items when filters leave no matching recipes', () => {
    const results = searchRecipes(dataset, {
      ...defaultOptions,
      selectedIngredientIds: new Set([3]),
      nature: 'positive',
    })

    expect(recipeIdsOf(results)).toEqual([])
    expect(results.availableIngredientIds.size).toBe(0)
    expect(results.availableEffectIds.size).toBe(0)
  })
})

describe('potions', () => {
  it('groups recipes that make the same potion', () => {
    const results = searchRecipes(
      { ...dataset, recipes: [[[0, 1], 0], [[1, 2], 1], [[0, 2], 0]] },
      defaultOptions,
    )

    expect(results.recipeCount).toBe(3)
    expect(results.potions).toEqual([
      { potionId: 0, recipeIds: [0, 2] },
      { potionId: 1, recipeIds: [1] },
    ])
  })

  it('orders potions', () => {
    const matches = [
      { potionId: 1, recipeIds: [1, 5, 6] },
      { potionId: 2, recipeIds: [2, 7] },
      { potionId: 0, recipeIds: [0] },
      { potionId: 3, recipeIds: [3] },
    ]
    const order = (by: PotionOrder) =>
      sortPotions(matches, dataset, by).map(({ potionId }) => potionId)

    expect(order('most-effects')).toEqual([3, 0, 2, 1])
    expect(order('fewest-effects')).toEqual([1, 0, 2, 3])
    expect(order('most-recipes')).toEqual([1, 2, 3, 0])
  })
})
