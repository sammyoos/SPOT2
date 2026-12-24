import assert from 'node:assert/strict'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const legacyIndexPath = new URL('../../data/index_big.js', import.meta.url)
const outputPath = new URL('../public/data/recipes.json', import.meta.url)
const legacyRecipeCount = 36_731
const expectedCounts = {
  ingredients: 113,
  effects: 55,
  recipes: 35_802,
  twoIngredientRecipes: 1_814,
  threeIngredientRecipes: 33_988,
}

const source = await readFile(legacyIndexPath, 'utf8')
const match = source.match(
  /sns\.index\s*=\s*([\s\S]*?)\s*;\s*\n}\( window\.sns/,
)
assert.ok(match, 'Could not find the serialized legacy index')

const legacyIndex = JSON.parse(match[1])
assert.ok(Array.isArray(legacyIndex) && legacyIndex.length === 4)

const ingredientList = legacyIndex[0][1]
const effectList = legacyIndex[1][1]
const recipeList = legacyIndex[2][1]

assert.equal(ingredientList.length, expectedCounts.ingredients)
assert.equal(effectList.length, expectedCounts.effects)
assert.equal(recipeList.length, legacyRecipeCount)

const ingredients = ingredientList.map(
  ([name, value, weight, location, contentPack, merchants, effectEntries]) => {
    assert.equal(typeof name, 'string')
    assert.ok(Number.isInteger(contentPack) && contentPack >= 0 && contentPack < 4)

    const effectIds = effectEntries.map(([effectId]) => effectId)
    assert.equal(new Set(effectIds).size, 4, `${name} must have four effects`)
    assert.ok(value !== '' && Number.isFinite(Number(value)), `${name} value`)
    assert.ok(weight !== '' && Number.isFinite(Number(weight)), `${name} weight`)
    assert.ok(location, `${name} location`)

    return [
      name,
      contentPack,
      effectIds,
      Number(value),
      Number(weight),
      location.replace('Abacean', 'Abecean'),
      // The source has no merchant data for Dragonborn ingredients.
      merchants || null,
    ]
  },
)

const effects = effectList.map(([name, nature]) => {
  assert.equal(typeof name, 'string')
  assert.ok(nature === 0 || nature === 1)
  return [name, nature]
})

let twoIngredientRecipes = 0
let threeIngredientRecipes = 0
const legacyRecipes = recipeList.map(([ingredientIds, effectIds, nature]) => {
  assert.ok(ingredientIds.length === 2 || ingredientIds.length === 3)
  assert.ok(effectIds.length >= 1 && effectIds.length <= 5)
  assert.ok(nature === 0 || nature === 1 || nature === 2)
  assert.ok(
    ingredientIds.every((id) => Number.isInteger(id) && id >= 0 && id < ingredients.length),
  )
  assert.ok(
    effectIds.every((id) => Number.isInteger(id) && id >= 0 && id < effects.length),
  )

  return [ingredientIds, effectIds, nature]
})

// The legacy generator compared each three-ingredient recipe with only two of
// its three pairs, so it kept some whose third ingredient adds no effect.
const pairEffectCounts = new Map(
  legacyRecipes
    .filter(([ingredientIds]) => ingredientIds.length === 2)
    .map(([ingredientIds, effectIds]) => [ingredientIds.join(), effectIds.length]),
)
const recipes = legacyRecipes.filter(([ingredientIds, effectIds]) => {
  if (ingredientIds.length === 2) {
    twoIngredientRecipes += 1
    return true
  }

  const [a, b, c] = ingredientIds
  const isRedundant = [[a, b], [a, c], [b, c]].some(
    (pair) => (pairEffectCounts.get(pair.join()) ?? 0) >= effectIds.length,
  )
  if (!isRedundant) threeIngredientRecipes += 1
  return !isRedundant
})

assert.equal(recipes.length, expectedCounts.recipes)

assert.equal(twoIngredientRecipes, expectedCounts.twoIngredientRecipes)
assert.equal(threeIngredientRecipes, expectedCounts.threeIngredientRecipes)

const payload = {
  schemaVersion: 2,
  ingredients,
  effects,
  recipes,
}
const outputDirectory = new URL('../public/data/', import.meta.url)
await mkdir(outputDirectory, { recursive: true })
await writeFile(outputPath, `${JSON.stringify(payload)}\n`)

console.info(
  `Prepared ${recipes.length.toLocaleString()} recipes at ${fileURLToPath(outputPath)}`,
)
