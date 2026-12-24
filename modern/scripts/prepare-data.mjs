// Builds public/data/ingredients.json from a saved copy of
// https://en.uesp.net/wiki/Skyrim:Ingredients (UESP blocks automated fetches).
import assert from 'node:assert/strict'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { JSDOM } from 'jsdom'

const sourcePath = new URL(
  '../../source_data/www.uesp.net_wiki_Skyrim_Ingredients_2026-12-02.html',
  import.meta.url,
)
const outputPath = new URL('../public/data/ingredients.json', import.meta.url)

// Ids match contentPackNames in src/data/recipe-data.ts.
const BASE = 0
const DLC_TAGS = { DB: 1, DG: 2, HF: 3 }
const FISHING = 4
const RARE_CURIOS = 5
const SAINTS_AND_SEDUCERS = 6
const expectedPackCounts = [96, 11, 5, 2, 9, 51, 6]
const expectedEffectCount = 60

// Added by paid Creations, which are out of scope.
const excluded = new Set([
  'Bloodgrass',
  'Corrupted Human Heart',
  'Harrada',
  'Ironwood Fruit',
  'Mort Flesh',
  "Simon Rodayne's Heart",
  'Spiddal Stick',
  'Steel-Blue Entoloma',
  'Wild Grass Pod',
])
// The page uses both names for the same effect.
const effectAliases = { 'Fortify Archery': 'Fortify Marksman' }

const text = (node) => node.textContent.replace(/\s+/g, ' ').trim()

function contentPackOf(name, idCell, description, inCreationSection) {
  const tag = [...idCell.querySelectorAll('*')]
    .map(text)
    .find((value) => Object.hasOwn(DLC_TAGS, value))
  if (tag) return DLC_TAGS[tag]
  if (!inCreationSection) return BASE

  if (/Rare Curios/.test(description)) return RARE_CURIOS
  if (/Caught by Fishing/.test(description)) return FISHING
  // Rot Scale's row does not name its Creation, but it is the sixth of the six
  // ingredients the page attributes to Saints & Seducers.
  if (/Saints & Seducers/.test(description) || name === 'Rot Scale') {
    return SAINTS_AND_SEDUCERS
  }
  throw new Error(`Unknown Creation for ${name}: ${description}`)
}

const { document } = new JSDOM(await readFile(sourcePath, 'utf8')).window
const creationHeading = document.getElementById('Creation_Club_Ingredients')
const questHeading = document.getElementById('Quest_Ingredients')
assert.ok(creationHeading && questHeading, 'Section headings not found')
const follows = (node, other) =>
  Boolean(other.compareDocumentPosition(node) & 4 /* FOLLOWING */)

const effectPolarity = new Map()
const parsed = new Map()

for (const row of document.querySelectorAll('tr[id]')) {
  const [, idCell, descriptionCell] = row.cells
  const cells = [...(row.nextElementSibling?.cells ?? [])]
  if (!descriptionCell || cells.length < 7) continue

  const name = text(idCell.querySelector('a'))
  if (excluded.has(name)) continue

  const inCreationSection =
    follows(row, creationHeading) && !follows(row, questHeading)
  const effectNames = cells.slice(0, 4).map((cell) => {
    const link = [...cell.querySelectorAll('a')].find((a) => text(a) !== '')
    const effectName = effectAliases[text(link)] ?? text(link)
    const polarity = cell.classList.contains('EffectPos') ? 0 : 1
    assert.equal(effectPolarity.get(effectName) ?? polarity, polarity, effectName)
    effectPolarity.set(effectName, polarity)
    return effectName
  })
  const [baseValue, weight] = cells.slice(4, 6).map((cell) => parseFloat(text(cell)))
  const location = text(descriptionCell).replace('Abacean', 'Abecean')

  assert.equal(new Set(effectNames).size, 4, `${name} must have four effects`)
  assert.ok(Number.isFinite(baseValue) && Number.isFinite(weight), name)
  assert.ok(location, `${name} location`)

  if (parsed.has(name)) {
    assert.deepEqual(new Set(parsed.get(name).effectNames), new Set(effectNames), name)
    continue
  }
  parsed.set(name, {
    name,
    contentPackId: contentPackOf(name, idCell, location, inCreationSection),
    effectNames,
    baseValue,
    weight,
    location,
    merchants: text(cells[6]) || null,
  })
}

const byName = (a, b) => (a < b ? -1 : 1)
const effects = [...effectPolarity].sort(([a], [b]) => byName(a, b))
const effectIds = new Map(effects.map(([name], id) => [name, id]))
const ingredients = [...parsed.values()]
  .sort((a, b) => byName(a.name, b.name))
  .map((entry) => [
    entry.name,
    entry.contentPackId,
    entry.effectNames.map((name) => effectIds.get(name)).sort((a, b) => a - b),
    entry.baseValue,
    entry.weight,
    entry.location,
    entry.merchants,
  ])

assert.deepEqual(
  expectedPackCounts.map((_, id) => ingredients.filter(([, pack]) => pack === id).length),
  expectedPackCounts,
)
assert.equal(effects.length, expectedEffectCount)

await mkdir(new URL('.', outputPath), { recursive: true })
await writeFile(
  outputPath,
  `${JSON.stringify({ schemaVersion: 3, ingredients, effects })}\n`,
)
console.info(
  `Prepared ${ingredients.length} ingredients and ${effects.length} effects at ${fileURLToPath(outputPath)}`,
)
