import { describe, expect, it } from 'vitest'
import type { EffectRecord, IngredientRecord } from './recipe-data'
import { generateRecipes, MAX_EFFECTS } from './recipe-generator'

const ingredient = (name: string, effectIds: number[]): IngredientRecord =>
  [name, 0, effectIds, 1, 0.1, 'Somewhere', null]
const effectList = (count: number): EffectRecord[] =>
  Array.from({ length: count }, (_, id) => [`Effect ${id}`, id % 2 === 0 ? 0 : 1])

/** Recipes with their potion's effects and nature written out. */
function expand(...args: Parameters<typeof generateRecipes>) {
  const { potions, recipes } = generateRecipes(...args)
  return recipes.map(([ids, potionId]) => [ids, ...potions[potionId]] as const)
}

describe('generateRecipes', () => {
  it('lists pairs that share an effect and trios that add one', () => {
    const recipes = expand(
      [
        ingredient('A', [0, 2, 10, 11]),
        ingredient('B', [0, 4, 12, 13]),
        ingredient('C', [2, 4, 14, 15]),
        ingredient('D', [16, 17, 18, 19]),
      ],
      effectList(20),
    )

    expect(recipes).toEqual([
      [[0, 1], [0], 0],
      [[0, 2], [2], 0],
      [[1, 2], [4], 0],
      [[0, 1, 2], [0, 2, 4], 0],
    ])
  })

  it('drops a trio when any one of its pairs has the same effects', () => {
    const recipes = expand(
      [
        ingredient('A', [0, 10, 11, 12]),
        ingredient('B', [0, 1, 13, 14]),
        ingredient('C', [0, 1, 15, 16]),
      ],
      effectList(20),
    )

    expect(recipes.map(([ids]) => ids)).toEqual([[0, 1], [0, 2], [1, 2]])
  })

  it('classifies nature and handles effects at the mask boundaries', () => {
    const recipes = expand(
      [
        ingredient('A', [31, 32, 63, 0]),
        ingredient('B', [31, 63, 1, 3]),
        ingredient('C', [32, 5, 7, 9]),
      ],
      effectList(MAX_EFFECTS),
    )

    expect(recipes).toEqual([
      [[0, 1], [31, 63], 1],
      [[0, 2], [32], 0],
      [[0, 1, 2], [31, 32, 63], 2],
    ])
    expect(() => generateRecipes([], effectList(MAX_EFFECTS + 1))).toThrow()
  })

  it('gives recipes with the same effects one potion', () => {
    const { potions, recipes } = generateRecipes(
      [
        ingredient('A', [0, 10, 11, 12]),
        ingredient('B', [0, 13, 14, 15]),
        ingredient('C', [0, 16, 17, 18]),
      ],
      effectList(20),
    )

    expect(potions).toEqual([[[0], 0]])
    expect(recipes.map(([, potionId]) => potionId)).toEqual([0, 0, 0])
  })
})
