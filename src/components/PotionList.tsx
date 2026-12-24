import { useState } from 'react'
import { contentPackNames, type RecipeDataset } from '../data/recipe-data'
import type { PotionMatch } from '../data/recipe-search'
import { EffectName } from './EffectName'

const POTIONS_PER_STEP = 12
const FIRST_RECIPES = 3
const RECIPES_PER_STEP = 20

interface PotionListProps {
  dataset: RecipeDataset
  potions: readonly PotionMatch[]
}

export function PotionList({ dataset, potions }: PotionListProps) {
  const [visibleCount, setVisibleCount] = useState(POTIONS_PER_STEP)

  if (potions.length === 0) {
    return (
      <p className="empty">
        No recipe fits all of that. Remove something you chose, or adjust a filter.
      </p>
    )
  }

  return (
    <>
      {potions.slice(0, visibleCount).map((potion) => (
        <Potion dataset={dataset} potion={potion} key={potion.potionId} />
      ))}
      {potions.length > visibleCount && (
        <button
          className="link-button"
          type="button"
          onClick={() => setVisibleCount((count) => count + POTIONS_PER_STEP)}
        >
          Show more potions
        </button>
      )}
    </>
  )
}

function Potion({
  dataset,
  potion: { potionId, recipeIds },
}: {
  dataset: RecipeDataset
  potion: PotionMatch
}) {
  const [visibleCount, setVisibleCount] = useState(FIRST_RECIPES)
  const [effectIds] = dataset.potions[potionId]
  // Beneficial effects first. Sorting is stable, so names stay in order.
  const orderedEffects = effectIds
    .map((id) => dataset.effects[id])
    .sort(([, a], [, b]) => a - b)
  const hiddenCount = recipeIds.length - visibleCount

  return (
    <article className="potion">
      <h3>
        {orderedEffects.map((effect) => (
          <EffectName effect={effect} key={effect[0]} />
        ))}
      </h3>
      <p>
        {recipeIds.length === 1
          ? 'One way to brew it'
          : `${recipeIds.length.toLocaleString('en-US')} ways to brew it`}
      </p>
      <ul>
        {recipeIds.slice(0, visibleCount).map((recipeId) => (
          <Recipe
            dataset={dataset}
            ingredientIds={dataset.recipes[recipeId][0]}
            key={recipeId}
          />
        ))}
      </ul>
      {hiddenCount > 0 && (
        <button
          className="link-button"
          type="button"
          onClick={() => setVisibleCount((count) => count + RECIPES_PER_STEP)}
        >
          Show {Math.min(hiddenCount, RECIPES_PER_STEP)} more ways
        </button>
      )}
    </article>
  )
}

function Recipe({
  dataset: { ingredients, effects },
  ingredientIds,
}: {
  dataset: RecipeDataset
  ingredientIds: readonly number[]
}) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <li>
      <button
        className="recipe"
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        <span>{ingredientIds.map((id) => ingredients[id][0]).join(' + ')}</span>
        <small>{isOpen ? 'Hide notes' : 'Notes'}</small>
      </button>
      {isOpen && (
        <div className="notes">
          {ingredientIds.map((id) => {
            const [name, packId, effectIds, value, weight, location, merchants] =
              ingredients[id]
            return (
              <section aria-label={`${name} notes`} key={id}>
                <h4>{name}</h4>
                <p>{location}</p>
                <p>{effectIds.map((effectId) => effects[effectId][0]).join(', ')}</p>
                <small>
                  Merchants: {merchants ?? 'unknown'} · Value {value} · Weight{' '}
                  {weight} · {contentPackNames[packId]}
                </small>
              </section>
            )
          })}
        </div>
      )}
    </li>
  )
}
