import { useRef } from 'react'
import {
  contentPackIds,
  contentPackNames,
  type ContentPackId,
  type RecipeDataset,
} from '../data/recipe-data'
import type {
  EffectCountFilter,
  IngredientCountFilter,
  RecipeNatureFilter,
  RecipeSearchOptions,
} from '../data/recipe-search'

type Option<Value> = readonly [value: Value, label: string]

const ingredientCounts: readonly Option<IngredientCountFilter>[] = [
  ['any', '2 or 3'],
  [2, '2'],
  [3, '3'],
]
const natures: readonly Option<RecipeNatureFilter>[] = [
  ['any', 'Any'],
  ['positive', 'Beneficial'],
  ['negative', 'Harmful'],
]
const effectCounts: readonly Option<EffectCountFilter>[] = [
  ['any', 'Any'],
  [1, '1'],
  [2, '2'],
  [3, '3'],
  [4, '4'],
  [5, '5'],
]
const packGroups: readonly { title: string; packIds: readonly ContentPackId[] }[] = [
  { title: 'The game and its add-ons', packIds: [0, 2, 3, 1] },
  { title: 'Creations', packIds: [4, 5, 6] },
]

interface FiltersProps {
  dataset: RecipeDataset
  search: RecipeSearchOptions
  onChange: (changes: Partial<RecipeSearchOptions>) => void
  onTogglePack: (id: ContentPackId) => void
}

export function Filters({ dataset, search, onChange, onTogglePack }: FiltersProps) {
  const packDialog = useRef<HTMLDialogElement>(null)
  const { enabledContentPacks } = search

  return (
    <div className="filters">
      <Segmented
        legend="Ingredients"
        options={ingredientCounts}
        value={search.ingredientCount}
        onSelect={(ingredientCount) => onChange({ ingredientCount })}
      />
      <Segmented
        legend="Kind"
        options={natures}
        value={search.nature}
        onSelect={(nature) => onChange({ nature })}
      />
      <Segmented
        legend="Effects"
        options={effectCounts}
        value={search.effectCount}
        onSelect={(effectCount) => onChange({ effectCount })}
      />
      <button
        className="outline-button"
        type="button"
        onClick={() => packDialog.current?.showModal()}
      >
        Content packs: {enabledContentPacks.size} of {contentPackIds.length}
      </button>

      <dialog ref={packDialog} aria-labelledby="packs-heading">
        <h2 id="packs-heading">Content packs</h2>
        <p>Tick what you have installed.</p>
        {packGroups.map(({ title, packIds }) => (
          <fieldset key={title}>
            <legend>{title}</legend>
            {packIds.map((id) => (
              <label key={id}>
                <input
                  type="checkbox"
                  checked={enabledContentPacks.has(id)}
                  onChange={() => onTogglePack(id)}
                />
                <span>{contentPackNames[id]}</span>
                <small>
                  {dataset.ingredients.filter(([, packId]) => packId === id).length}{' '}
                  ingredients
                </small>
              </label>
            ))}
          </fieldset>
        ))}
        <button
          className="solid-button"
          type="button"
          onClick={() => packDialog.current?.close()}
        >
          Done
        </button>
      </dialog>
    </div>
  )
}

interface SegmentedProps<Value> {
  legend: string
  options: readonly Option<Value>[]
  value: Value
  onSelect: (value: Value) => void
}

function Segmented<Value extends string | number>({
  legend,
  options,
  value,
  onSelect,
}: SegmentedProps<Value>) {
  return (
    <fieldset className="segmented">
      <legend className="field-label">{legend}</legend>
      <div>
        {options.map(([option, label]) => (
          <button
            key={option}
            type="button"
            aria-pressed={option === value}
            onClick={() => onSelect(option)}
          >
            {label}
          </button>
        ))}
      </div>
    </fieldset>
  )
}
