import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import type { RecipeDataset } from '../src/data/recipe-data'

const dataset = JSON.parse(
  readFileSync(new URL('../public/data/recipes.json', import.meta.url), 'utf8'),
) as RecipeDataset

function findRecipe(ingredientNames: string[]) {
  const expectedNames = [...ingredientNames].sort()

  return dataset.recipes.find(([ingredientIds]) => {
    const names = ingredientIds
      .map((id) => dataset.ingredients[id][0])
      .sort()

    return names.length === expectedNames.length
      && names.every((name, index) => name === expectedNames[index])
  })
}

describe('prepared legacy recipe data', () => {
  it('preserves the agreed ingredient, effect, and recipe counts', () => {
    expect(dataset.schemaVersion).toBe(2)
    expect(dataset.ingredients).toHaveLength(113)
    expect(
      [...new Set(dataset.ingredients.map(([, contentPackId]) => contentPackId))].sort(),
    ).toEqual([0, 1, 2, 3])
    expect(dataset.effects).toHaveLength(55)
    expect(dataset.recipes).toHaveLength(35_802)
    expect(dataset.recipes.filter(([ingredients]) => ingredients.length === 2)).toHaveLength(1_814)
    expect(dataset.recipes.filter(([ingredients]) => ingredients.length === 3)).toHaveLength(33_988)
    expect(dataset.recipes.filter(([, effects]) => effects.length === 5)).toHaveLength(12)
  })

  it('has details for every ingredient', () => {
    const longfin = dataset.ingredients.find(([name]) => name === 'Abecean Longfin')
    expect(longfin?.slice(3)).toEqual([
      15,
      0.5,
      'Collected by catching Abecean Longfin fish.',
      'Common',
    ])

    for (const [, contentPackId, effectIds, , , location, merchants] of dataset.ingredients) {
      expect(new Set(effectIds).size).toBe(4)
      expect(location).not.toBe('')
      expect(merchants === null).toBe(contentPackId === 1)
    }
  })

  it('preserves the agreed two- and three-ingredient examples', () => {
    const twoIngredientRecipe = findRecipe(['Blue Mountain Flower', 'Wheat'])
    const threeIngredientRecipe = findRecipe([
      'Bear Claws',
      'Charred Skeever Hide',
      'Wheat',
    ])

    expect(twoIngredientRecipe).toBeDefined()
    expect(threeIngredientRecipe).toBeDefined()
    if (!twoIngredientRecipe || !threeIngredientRecipe) return

    expect(twoIngredientRecipe[1].map((id) => dataset.effects[id][0])).toEqual([
      'Fortify Health',
      'Restore Health',
    ])
    expect(threeIngredientRecipe[1].map((id) => dataset.effects[id][0])).toEqual([
      'Fortify Health',
      'Restore Health',
      'Restore Stamina',
    ])
  })

  it('has no three-ingredient recipe that one of its pairs already covers', () => {
    const pairEffectCounts = new Map(
      dataset.recipes
        .filter(([ingredients]) => ingredients.length === 2)
        .map(([ingredients, effects]) => [ingredients.join(), effects.length]),
    )
    const redundant = dataset.recipes.filter(
      ([ingredients, effects]) =>
        ingredients.length === 3
        && ingredients.some((_, skipped) => {
          const pair = ingredients.filter((__, index) => index !== skipped)
          return (pairEffectCounts.get(pair.join()) ?? 0) >= effects.length
        }),
    )

    expect(redundant).toHaveLength(0)
    expect(
      findRecipe(['Abecean Longfin', 'Beehive Husk', 'Hawk Feathers']),
    ).toBeUndefined()
    expect(findRecipe(['Beehive Husk', 'Hawk Feathers'])).toBeDefined()
  })
})
