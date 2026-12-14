import assert from 'node:assert/strict'
import test from 'node:test'
import { dinnerBudget, shoppingList, WEEK } from '../src/lib/colesWeek.js'

test('the shopping list adds up every dinner', () => {
  const items = Object.fromEntries(
    shoppingList().flatMap(({ items }) => items.map(({ name, amount }) => [name, amount])),
  )
  assert.equal(items['Chicken thigh fillets'], '600 g')
  assert.equal(items['Potatoes'], '1 kg')
  assert.equal(items['Carrots'], '5')
  assert.equal(items['Chopped tomatoes, 400 g'], '3 cans')
  assert.equal(items['Rice'], '450 g')
})

test('every ingredient a dinner uses reaches the list', () => {
  const used = new Set(WEEK.flatMap(({ uses }) => Object.keys(uses)))
  assert.equal(shoppingList().flatMap(({ items }) => items).length, used.size)
  assert.equal(WEEK.length, 7)
})

test('dinnerBudget splits what is left after the rest of the shop', () => {
  assert.deepEqual(dinnerBudget({ budget: '150', other: '66', dinners: '7', people: '2' }), {
    total: 84,
    perDinner: 12,
    perServe: 6,
  })
})

test('dinnerBudget gives no answer for numbers that make no sense', () => {
  const ok = { budget: 150, other: 60, dinners: 7, people: 2 }
  for (const bad of [{ budget: '' }, { other: 150 }, { other: -1 }, { dinners: 0 }, { people: 'x' }]) {
    assert.equal(dinnerBudget({ ...ok, ...bad }), null)
  }
})
