import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import type { EffectRecord, IngredientRecord } from '../src/data/recipe-data'
import { generateRecipes } from '../src/data/recipe-generator'

const { schemaVersion, ingredients, effects } = JSON.parse(
  readFileSync(new URL('../public/data/ingredients.json', import.meta.url), 'utf8'),
) as {
  schemaVersion: number
  ingredients: IngredientRecord[]
  effects: EffectRecord[]
}
const { potions, recipes } = generateRecipes(ingredients, effects)

function findRecipe(names: string[]) {
  const key = [...names].sort().join()
  return recipes.find(
    ([ids]) => ids.map((id) => ingredients[id][0]).sort().join() === key,
  )
}

function countRecipes(isIncluded: (ingredient: IngredientRecord) => boolean) {
  const matches = recipes.filter(([ids]) =>
    ids.every((id) => isIncluded(ingredients[id])),
  )
  return [2, 3].map((size) => matches.filter(([ids]) => ids.length === size).length)
}

const effectNames = (name: string) =>
  ingredients.find(([other]) => other === name)?.[2].map((id) => effects[id][0])

describe('prepared ingredient data', () => {
  it('has every ingredient, by content pack', () => {
    expect(schemaVersion).toBe(3)
    expect(
      [0, 1, 2, 3, 4, 5, 6].map(
        (packId) => ingredients.filter(([, id]) => id === packId).length,
      ),
    ).toEqual([96, 11, 5, 2, 9, 51, 6])
    expect(new Set(ingredients.map(([name]) => name)).size).toBe(180)
    expect(effects).toHaveLength(60)
  })

  it('has details for every ingredient', () => {
    const longfin = ingredients.find(([name]) => name === 'Abecean Longfin')
    expect(longfin?.slice(3)).toEqual([
      15,
      0.5,
      'Collected by catching Abecean Longfin fish.',
      'Common',
    ])
    for (const [, , effectIds, , , location] of ingredients) {
      expect(new Set(effectIds).size).toBe(4)
      expect(location).not.toBe('')
    }
  })

  it('has the expected Creations data', () => {
    expect(effectNames('Ambrosia')).toEqual([
      'Cure Poison',
      'Fortify Health',
      'Regenerate Health',
      'Restore Health',
    ])
    expect(ingredients.find(([name]) => name === 'Rot Scale')?.[1]).toBe(6)
    expect(ingredients.find(([name]) => name === 'Aloe Vera Leaves')?.[1]).toBe(0)
    expect(effectNames('Healing Salts')).toBeUndefined()
    expect(effectNames('Mort Flesh')).toBeUndefined()
  })
})

describe('recipes from the prepared data', () => {
  it('has the expected totals', () => {
    // The original 113 ingredients, as checked against the legacy index.
    expect(
      countRecipes(([name, packId]) => packId < 4 && name !== 'Aloe Vera Leaves'),
    ).toEqual([1_814, 33_988])
    expect(countRecipes(([, packId]) => packId < 4)).toEqual([1_861, 35_368])
    expect(countRecipes(() => true)).toEqual([4_405, 129_446])
  })

  it('keeps the agreed examples', () => {
    const effectsOf = (names: string[]) => {
      const recipe = findRecipe(names)
      return recipe && potions[recipe[1]][0].map((id) => effects[id][0])
    }

    expect(effectsOf(['Blue Mountain Flower', 'Wheat'])).toEqual([
      'Fortify Health',
      'Restore Health',
    ])
    expect(effectsOf(['Bear Claws', 'Charred Skeever Hide', 'Wheat'])).toEqual([
      'Fortify Health',
      'Restore Health',
      'Restore Stamina',
    ])
    expect(effectsOf(['Beehive Husk', 'Hawk Feathers'])).toBeDefined()
    expect(
      effectsOf(['Abecean Longfin', 'Beehive Husk', 'Hawk Feathers']),
    ).toBeUndefined()
  })
})
