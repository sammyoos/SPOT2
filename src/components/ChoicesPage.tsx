import { useRef, useState } from 'react'
import type { RecipeDataset } from '../data/recipe-data'
import type { RecipeSearchOptions, RecipeSearchResult } from '../data/recipe-search'
import { EffectName } from './EffectName'
import { FlowerPlate } from './FlowerPlate'

type ListName = 'ingredients' | 'effects'

interface ChoicesPageProps {
  dataset: RecipeDataset
  search: RecipeSearchOptions
  result: RecipeSearchResult
  onToggleIngredient: (id: number) => void
  onToggleEffect: (id: number) => void
  onReset: () => void
}

function matchingIds(
  entries: readonly (readonly [name: string, ...rest: unknown[]])[],
  viableIds: ReadonlySet<number>,
  selectedIds: ReadonlySet<number>,
  text: string,
): number[] {
  const wanted = text.trim().toLowerCase()
  return entries.flatMap(([name], id) =>
    viableIds.has(id)
    && !selectedIds.has(id)
    && name.toLowerCase().includes(wanted)
      ? [id]
      : [],
  )
}

export function ChoicesPage({
  dataset: { ingredients, effects },
  search: { selectedIngredientIds, selectedEffectIds },
  result: { availableIngredientIds, availableEffectIds },
  onToggleIngredient,
  onToggleEffect,
  onReset,
}: ChoicesPageProps) {
  const [text, setText] = useState('')
  const [chosenList, setChosenList] = useState<ListName>('ingredients')
  const searchBox = useRef<HTMLInputElement>(null)

  const ids: Record<ListName, number[]> = {
    ingredients: matchingIds(
      ingredients,
      availableIngredientIds,
      selectedIngredientIds,
      text,
    ),
    effects: matchingIds(effects, availableEffectIds, selectedEffectIds, text),
  }
  // While searching, show the other list if only that one has a match.
  const otherList = chosenList === 'effects' ? 'ingredients' : 'effects'
  const list =
    text && ids[chosenList].length === 0 && ids[otherList].length > 0
      ? otherList
      : chosenList

  const tabs = [
    { name: 'ingredients', label: 'Ingredients', viable: availableIngredientIds.size },
    { name: 'effects', label: 'Effects', viable: availableEffectIds.size },
  ] as const

  function choose(id: number) {
    if (list === 'ingredients') onToggleIngredient(id)
    else onToggleEffect(id)
    setText('')
  }

  return (
    <section className="page page-left" aria-label="Choices">
      <header>
        <div>
          <h1>Skyrim Potion Optimizer</h1>
          <p>Name what you need, or what you hold.</p>
        </div>
        <FlowerPlate />
      </header>

      <div className="search-box">
        <input
          ref={searchBox}
          type="text"
          inputMode="search"
          autoComplete="off"
          aria-label="Find an ingredient or effect"
          placeholder="Find an ingredient or effect"
          value={text}
          onChange={(event) => setText(event.currentTarget.value)}
        />
        {text && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setText('')
              searchBox.current?.focus()
            }}
          >
            ×
          </button>
        )}
      </div>

      <div className="selections">
        {[...selectedEffectIds].map((id) => (
          <SelectionChip
            key={`effect-${id}`}
            name={effects[id][0]}
            onRemove={() => onToggleEffect(id)}
          />
        ))}
        {[...selectedIngredientIds].map((id) => (
          <SelectionChip
            key={`ingredient-${id}`}
            name={ingredients[id][0]}
            onRemove={() => onToggleIngredient(id)}
          />
        ))}
        <button
          className="link-button"
          type="button"
          onClick={() => {
            setText('')
            onReset()
          }}
        >
          Reset all
        </button>
      </div>

      <div className="tabs" role="group" aria-label="Choose from">
        {tabs.map(({ name, label, viable }) => (
          <button
            key={name}
            type="button"
            aria-pressed={list === name}
            onClick={() => setChosenList(name)}
          >
            {label} <small>{viable} viable</small>
          </button>
        ))}
      </div>

      <ul className="choices" aria-label={`Viable ${list}`}>
        {ids[list].map((id) => (
          <li key={`${list}-${id}`}>
            <button type="button" onClick={() => choose(id)}>
              {list === 'ingredients' ? (
                ingredients[id][0]
              ) : (
                <EffectName effect={effects[id]} />
              )}
            </button>
          </li>
        ))}
      </ul>
      {ids[list].length === 0 && (
        <p className="empty">
          {text ? 'Nothing viable matches that name.' : 'Nothing more can be added.'}
        </p>
      )}
    </section>
  )
}

function SelectionChip({ name, onRemove }: { name: string; onRemove: () => void }) {
  return (
    <button
      className="selection"
      type="button"
      aria-label={`Remove ${name}`}
      onClick={onRemove}
    >
      {name}
      <span aria-hidden="true">×</span>
    </button>
  )
}
