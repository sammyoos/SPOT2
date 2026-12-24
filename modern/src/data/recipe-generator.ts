import type {
  EffectRecord,
  IngredientRecord,
  RecipeNatureId,
  RecipeRecord,
} from './recipe-data'

const BITS_PER_MASK = 32
export const MAX_EFFECTS = BITS_PER_MASK * 2

function countBits(mask: number): number {
  let bits = mask - ((mask >>> 1) & 0x55555555)
  bits = (bits & 0x33333333) + ((bits >>> 2) & 0x33333333)
  return Math.imul((bits + (bits >>> 4)) & 0x0f0f0f0f, 0x01010101) >>> 24
}

/**
 * Lists every useful recipe: each pair that shares an effect, and each trio
 * with more effects than any of its pairs. Effect sets are held as two 32-bit
 * masks because this checks about a million trios while the page loads.
 */
export function generateRecipes(
  ingredients: readonly IngredientRecord[],
  effects: readonly EffectRecord[],
): RecipeRecord[] {
  if (effects.length > MAX_EFFECTS) {
    throw new Error(`Cannot handle more than ${MAX_EFFECTS} effects`)
  }

  const size = ingredients.length
  const low = new Int32Array(size)
  const high = new Int32Array(size)
  ingredients.forEach(([, , effectIds], id) => {
    for (const effectId of effectIds) {
      if (effectId < BITS_PER_MASK) low[id] |= 1 << effectId
      else high[id] |= 1 << (effectId - BITS_PER_MASK)
    }
  })

  function toRecipe(
    ingredientIds: number[],
    lowMask: number,
    highMask: number,
  ): RecipeRecord {
    const effectIds: number[] = []
    let negatives = 0
    for (let id = 0; id < effects.length; id += 1) {
      const mask = id < BITS_PER_MASK ? lowMask : highMask
      if ((mask >>> (id % BITS_PER_MASK)) & 1) {
        effectIds.push(id)
        negatives += effects[id][1]
      }
    }
    const nature: RecipeNatureId =
      negatives === 0 ? 0 : negatives === effectIds.length ? 1 : 2
    return [ingredientIds, effectIds, nature]
  }

  const pairs: RecipeRecord[] = []
  const trios: RecipeRecord[] = []

  for (let a = 0; a < size; a += 1) {
    for (let b = a + 1; b < size; b += 1) {
      const lowAB = low[a] & low[b]
      const highAB = high[a] & high[b]
      const countAB = countBits(lowAB) + countBits(highAB)
      if (countAB > 0) pairs.push(toRecipe([a, b], lowAB, highAB))

      for (let c = b + 1; c < size; c += 1) {
        const lowAC = low[a] & low[c]
        const highAC = high[a] & high[c]
        const lowBC = low[b] & low[c]
        const highBC = high[b] & high[c]
        const lowAll = lowAB | lowAC | lowBC
        const highAll = highAB | highAC | highBC
        const count = countBits(lowAll) + countBits(highAll)

        if (
          count > countAB
          && count > countBits(lowAC) + countBits(highAC)
          && count > countBits(lowBC) + countBits(highBC)
        ) {
          trios.push(toRecipe([a, b, c], lowAll, highAll))
        }
      }
    }
  }

  return pairs.concat(trios)
}
