import { afterEach, describe, expect, it, vi } from 'vitest'
import { loadRecipeDataset } from './recipe-data-loader'

const validPayload = {
  schemaVersion: 3,
  ingredients: [
    ['Blue Mountain Flower', 0, [0, 1, 2, 3], 2, 0.1, 'Skyrim', 'Common'],
    ['Twin Flower', 6, [0, 1, 2, 3], 2, 0.1, 'Skyrim', null],
  ],
  effects: [
    ['Restore Health', 0],
    ['Fortify Conjuration', 0],
    ['Fortify Health', 0],
    ['Damage Magicka Regen', 1],
  ],
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('loadRecipeDataset', () => {
  it('loads a dataset with valid record references', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify(validPayload), { status: 200 }),
      ),
    )

    await expect(loadRecipeDataset()).resolves.toEqual({
      ingredients: validPayload.ingredients,
      effects: validPayload.effects,
      potions: [[[0, 1, 2, 3], 2]],
      recipes: [[[0, 1], 0]],
    })
  })

  it('reports an invalid dataset and HTTP failures', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ schemaVersion: 1 }), { status: 200 }),
      ),
    )
    await expect(loadRecipeDataset()).rejects.toThrow(
      'Recipe data has an unsupported or invalid format',
    )

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(new Response(null, { status: 503 })),
    )
    await expect(loadRecipeDataset()).rejects.toThrow(
      'Recipe data request failed (503)',
    )
  })
})
