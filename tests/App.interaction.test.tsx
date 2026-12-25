// @vitest-environment jsdom
import { readFileSync } from 'node:fs'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../src/App'

const payload = readFileSync('public/data/ingredients.json', 'utf8')

beforeEach(async () => {
  vi.stubGlobal('fetch', vi.fn(async () => new Response(payload)))
  render(<App />)
  await screen.findByRole('region', { name: 'Recipes' })
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

const button = (name: string | RegExp) => screen.getByRole('button', { name })
const click = (name: string | RegExp) => fireEvent.click(button(name))
const summary = () => screen.getByRole('status').textContent
const filter = (group: string, option: string) =>
  fireEvent.click(
    within(screen.getByRole('group', { name: group })).getByRole('button', {
      name: option,
    }),
  )
const togglePack = (name: RegExp) =>
  fireEvent.click(screen.getByRole('checkbox', { name, hidden: true }))
const find = (value: string) =>
  fireEvent.change(screen.getByLabelText('Find an ingredient or effect'), {
    target: { value },
  })
const choices = () =>
  within(screen.getByRole('list', { name: /^Viable/ }))
    .queryAllByRole('button')
    .map((element) => element.textContent)
const potions = () => screen.getAllByRole('article')

describe('filters', () => {
  // Regression: changing a count more than once used to blank the page (PR #14).
  it.each([
    ['Ingredients', [['2', '1,861'], ['3', '35,368'], ['2 or 3', '37,229']]],
    ['Effects', [['5', '13'], ['1', '1,664'], ['Any', '37,229']]],
  ])('keeps working when %s is changed repeatedly', (group, changes) => {
    for (const [option, total] of changes) {
      filter(group, option)
      expect(summary()).toContain(`${total} recipes`)
    }
  })

  it('limits potions to beneficial or harmful', () => {
    filter('Kind', 'Beneficial')
    expect(within(potions()[0]).queryByLabelText('Harmful:')).toBeNull()

    filter('Kind', 'Harmful')
    expect(within(potions()[0]).queryByLabelText('Beneficial:')).toBeNull()
  })

  it('leaves Creations out until they are turned on, and on reset', () => {
    expect(choices()).not.toContain('Ambrosia')

    togglePack(/Rare Curios/)
    expect(summary()).toContain('104,946 recipes')
    expect(choices()).toContain('Ambrosia')
    expect(choices()).not.toContain('Angelfish')

    click('Reset all')
    expect(summary()).toContain('37,229 recipes')
  })

  it('drops a required ingredient when its pack is excluded', () => {
    click('Netch Jelly')
    togglePack(/Dragonborn/)

    expect(screen.queryByRole('button', { name: 'Remove Netch Jelly' })).toBeNull()
  })
})

describe('choices', () => {
  it('switches between the ingredients and effects lists', () => {
    const isOpen = (name: RegExp) => button(name).getAttribute('aria-pressed')
    expect([isOpen(/^Ingredients/), isOpen(/^Effects/)]).toEqual(['true', 'false'])

    click(/^Effects/)
    expect([isOpen(/^Ingredients/), isOpen(/^Effects/)]).toEqual(['false', 'true'])
    expect(choices()).toContain('Restore Health')
    expect(choices()).not.toContain('Wheat')

    click(/^Ingredients/)
    expect(choices()).toContain('Wheat')
  })

  it('updates viable counts as the search narrows and resets', () => {
    expect(button(/^Ingredients/).textContent).toContain('114 viable')
    expect(button(/^Effects/).textContent).toContain('55 viable')

    filter('Ingredients', '2')
    click('Netch Jelly')
    expect(button(/^Ingredients/).textContent).not.toContain('114 viable')
    expect(button(/^Effects/).textContent).not.toContain('55 viable')

    click('Reset all')
    expect(button(/^Ingredients/).textContent).toContain('114 viable')
  })

  it('finds ingredients and effects by part of a name', () => {
    find('WHEA')
    expect(choices()).toEqual(['Wheat'])

    find('restore h')
    expect(choices()).toEqual(['Restore Health'])

    click(/Restore Health/)
    expect(button('Remove Restore Health')).toBeDefined()
    expect(screen.getByLabelText('Find an ingredient or effect')).toHaveProperty('value', '')

    find('no such thing')
    expect(screen.getByText('Nothing viable matches that name.')).toBeDefined()
  })

  it('stay removable when nothing matches', () => {
    click('Netch Jelly')
    filter('Effects', '5')
    filter('Ingredients', '2')
    expect(summary()).toContain('0 recipes')
    expect(screen.getByText(/No recipe fits all of that/)).toBeDefined()

    click('Remove Netch Jelly')
    click('Reset all')
    expect(summary()).toContain('37,229 recipes')
  })
})

describe('results', () => {
  it('groups recipes under the potion they produce and shows more', () => {
    find('wheat')
    click('Wheat')
    filter('Ingredients', '2')
    fireEvent.change(screen.getByLabelText('Order'), {
      target: { value: 'most-recipes' },
    })
    const [first] = potions()
    const total = Number(first.textContent?.match(/(\d+) ways to brew it/)?.[1])
    const recipes = () => within(first).getAllByRole('listitem').length
    expect(total).toBeGreaterThan(3)
    expect(recipes()).toBe(3)

    while (within(first).queryByRole('button', { name: /more ways/ })) {
      fireEvent.click(within(first).getByRole('button', { name: /more ways/ }))
    }
    expect(recipes()).toBe(total)
  })

  it('shows more potions, and starts again when the search changes', () => {
    click('Show more potions')
    expect(potions()).toHaveLength(24)

    filter('Ingredients', '2')
    expect(potions()).toHaveLength(12)
  })

  it('shows notes for each ingredient of a recipe', () => {
    click('Abecean Longfin')
    click('Netch Jelly')
    fireEvent.click(screen.getAllByRole('button', { name: /Netch Jelly.*Notes/ })[0])

    const longfin = screen.getByRole('region', { name: 'Abecean Longfin notes' })
    expect(longfin.textContent).toContain('Collected by catching Abecean Longfin fish.')
    expect(longfin.textContent).toContain('Merchants: Common')
    expect(longfin.textContent).toContain('Fortify Restoration')
    const jelly = screen.getByRole('region', { name: 'Netch Jelly notes' })
    expect(jelly.textContent).toContain('Merchants: unknown')
    expect(jelly.textContent).toContain('Dragonborn')
  })
})
