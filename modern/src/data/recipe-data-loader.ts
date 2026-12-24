import {
  contentPackNames,
  type EffectRecord,
  type IngredientRecord,
  type RecipeDataset,
} from './recipe-data'
import { generateRecipes, MAX_EFFECTS } from './recipe-generator'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isIngredientRecord(value: unknown, effectCount: number): boolean {
  return (
    Array.isArray(value)
    && value.length === 7
    && typeof value[0] === 'string'
    && Number.isInteger(value[1])
    && value[1] >= 0
    && value[1] < contentPackNames.length
    && isIndexList(value[2], effectCount)
    && new Set(value[2]).size === 4
    && value[2].length === 4
    && Number.isFinite(value[3])
    && Number.isFinite(value[4])
    && typeof value[5] === 'string'
    && (value[6] === null || typeof value[6] === 'string')
  )
}

function isEffectRecord(value: unknown): boolean {
  return (
    Array.isArray(value)
    && value.length === 2
    && typeof value[0] === 'string'
    && (value[1] === 0 || value[1] === 1)
  )
}

function isIndexList(value: unknown, limit: number): value is number[] {
  return (
    Array.isArray(value)
    && value.every((id) => Number.isInteger(id) && id >= 0 && id < limit)
  )
}

interface IngredientCatalog {
  schemaVersion: 3
  ingredients: readonly IngredientRecord[]
  effects: readonly EffectRecord[]
}

function isIngredientCatalog(value: unknown): value is IngredientCatalog {
  if (!isRecord(value) || value.schemaVersion !== 3) return false

  const { ingredients, effects } = value

  return (
    Array.isArray(ingredients)
    && Array.isArray(effects)
    && effects.length <= MAX_EFFECTS
    && effects.every(isEffectRecord)
    && ingredients.every((ingredient) =>
      isIngredientRecord(ingredient, effects.length),
    )
  )
}

export async function loadRecipeDataset(
  signal?: AbortSignal,
): Promise<RecipeDataset> {
  const response = await fetch(`${import.meta.env.BASE_URL}data/ingredients.json`, {
    // Revalidate so a new release never runs against an older cached dataset.
    cache: 'no-cache',
    signal,
  })

  if (!response.ok) {
    throw new Error(`Recipe data request failed (${response.status})`)
  }

  const payload: unknown = await response.json()
  if (!isIngredientCatalog(payload)) {
    throw new Error('Recipe data has an unsupported or invalid format')
  }

  const { ingredients, effects } = payload
  return { ingredients, effects, recipes: generateRecipes(ingredients, effects) }
}
