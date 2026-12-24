// @vitest-environment jsdom
import { readFileSync } from 'node:fs'
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../src/App'

const payload = readFileSync('public/data/recipes.json', 'utf8')

beforeEach(async () => {
  vi.stubGlobal('fetch', vi.fn(async () => new Response(payload)))
  render(<App />)
  await screen.findByRole('heading', { name: 'Recipes' })
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

const resultCount = () => screen.getByRole('status').textContent
const group = (name: RegExp) => screen.getByRole('group', { name })

describe('recipe explorer', () => {
  // Regression: these dropdowns used to blank the page (PR #14). React only
  // defers the state update after an earlier change, so change them repeatedly.
  it.each([
    ['Ingredient count', [['2', '1,814'], ['3', '33,988'], ['any', '35,802']]],
    ['Effect count', [['5', '12'], ['1', '1,623'], ['any', '35,802']]],
  ])('keeps working when %s is changed repeatedly', (label, changes) => {
    for (const [value, total] of changes) {
      fireEvent.change(screen.getByLabelText(label), { target: { value } })

      expect(resultCount()).toContain(`of ${total} viable recipes`)
    }
  })

  it('updates viable counts as the search narrows and resets', () => {
    expect(group(/Required ingredients/).textContent).toContain('113 viable')
    expect(group(/Required effects/).textContent).toContain('55 viable')

    fireEvent.change(screen.getByLabelText('Ingredient count'), {
      target: { value: '2' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Netch Jelly' }))
    const viable = (name: RegExp) =>
      Number(group(name).textContent?.match(/(\d+) viable/)?.[1])
    expect(viable(/Required ingredients/)).toBeLessThan(113)
    expect(viable(/Required effects/)).toBeLessThan(55)

    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    expect(viable(/Required ingredients/)).toBe(113)
    expect(viable(/Required effects/)).toBe(55)
  })

  it('shows details only while an ingredient is selected', () => {
    fireEvent.click(screen.getByRole('button', { name: 'Abecean Longfin' }))
    const details = screen.getByRole('region', { name: 'Abecean Longfin details' })
    expect(within(details).getByText('Collected by catching Abecean Longfin fish.')).toBeDefined()
    expect(within(details).getByText('Common')).toBeDefined()
    expect(within(details).getByText('Base Skyrim')).toBeDefined()

    fireEvent.click(screen.getByRole('button', { name: 'Remove Abecean Longfin' }))
    expect(screen.queryByRole('region', { name: 'Abecean Longfin details' })).toBeNull()
  })

  it('shows merchant availability as unknown when the source has none', () => {
    fireEvent.click(screen.getByRole('button', { name: 'Netch Jelly' }))
    const details = screen.getByRole('region', { name: 'Netch Jelly details' })

    expect(within(details).getByText('Unknown')).toBeDefined()
  })
})
