export type ContentPackId = 0 | 1 | 2 | 3 | 4 | 5 | 6
export type EffectPolarityId = 0 | 1
export type RecipeNatureId = 0 | 1 | 2

export type IngredientRecord = readonly [
  name: string,
  contentPackId: ContentPackId,
  effectIds: readonly number[],
  baseValue: number,
  weight: number,
  location: string,
  merchantAvailability: string | null,
]
export type EffectRecord = readonly [name: string, polarityId: EffectPolarityId]
export type RecipeRecord = readonly [
  ingredientIds: readonly number[],
  effectIds: readonly number[],
  natureId: RecipeNatureId,
]

export interface RecipeDataset {
  ingredients: readonly IngredientRecord[]
  effects: readonly EffectRecord[]
  recipes: readonly RecipeRecord[]
}

export const contentPackNames = [
  'Base Skyrim',
  'Dragonborn',
  'Dawnguard',
  'Hearthfire',
  'Fishing',
  'Rare Curios',
  'Saints & Seducers',
] as const

export const contentPackIds = [0, 1, 2, 3, 4, 5, 6] as const

/** Creations start excluded: not every player has them installed. */
export const defaultContentPackIds = [0, 1, 2, 3] as const
