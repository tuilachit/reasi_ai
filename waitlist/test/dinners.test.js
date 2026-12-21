import assert from 'node:assert/strict'
import test from 'node:test'
import {
  cookingAmounts,
  DINNERS,
  listAsText,
  pantryBasics,
  shoppingList,
  STARTING_PICKS,
} from '../src/lib/dinners.js'

const amounts = (ids, people) =>
  Object.fromEntries(
    shoppingList(ids, people).flatMap(({ items }) => items.map(({ name, amount }) => [name, amount])),
  )

test('one person gets whole onions, cans and lettuces', () => {
  const list = amounts(['bolognese', 'tacos'], 1)
  assert.equal(list['Brown onions'], '1')
  assert.equal(list['Chopped tomatoes, 400 g'], '1 can')
  assert.equal(list['Iceberg lettuce'], '1')
  assert.equal(list['Garlic'], '1 clove')
  assert.equal(list['Grated tasty cheese'], '50 g')
})

test('eight people scales everything up', () => {
  const list = amounts(['bolognese', 'frittata', 'tuna'], 8)
  assert.equal(list['Beef mince'], '1 kg')
  assert.equal(list['Pasta'], '1.6 kg')
  assert.equal(list['Milk'], '1 L')
  assert.equal(list['Eggs'], '16')
  assert.equal(list['Brown onions'], '4')
  assert.equal(list['Chopped tomatoes, 400 g'], '4 cans')
})

test('a shared ingredient is added up first and rounded up once', () => {
  // Half a can each for two people, so one can covers both dinners.
  assert.equal(amounts(['curry'], 2)['Coconut milk, 400 ml'], '1 can')
  assert.equal(amounts(['dhal'], 2)['Coconut milk, 400 ml'], '1 can')
  assert.equal(amounts(['curry', 'dhal'], 2)['Coconut milk, 400 ml'], '1 can')
  // 1 + 0.5 cans becomes 2, and 30 g + 30 g of cheese becomes 100 g.
  assert.equal(amounts(['bolognese', 'dhal'], 2)['Chopped tomatoes, 400 g'], '2 cans')
  assert.equal(amounts(['tacos', 'frittata'], 1)['Grated tasty cheese'], '100 g')
  assert.equal(amounts(['bolognese', 'tacos'], 2)['Beef mince'], '500 g')
})

test('nothing picked gives an empty list', () => {
  assert.deepEqual(shoppingList([], 4), [])
  assert.deepEqual(pantryBasics([]), [])
  assert.equal(listAsText([], 4), '')
})

test('every ingredient of every dinner reaches the list, for 1 to 8 people', () => {
  const ids = DINNERS.map(({ id }) => id)
  const used = new Set(DINNERS.flatMap(({ uses }) => Object.keys(uses)))
  assert.equal(new Set(ids).size, ids.length)
  for (let people = 1; people <= 8; people++) {
    const list = Object.values(amounts(ids, people))
    assert.equal(list.length, used.size)
    for (const amount of list) assert.match(amount, /^[1-9]\d*(\.\d+)?( (g|kg|ml|L|cans?|cloves?|slices?))?$/)
  }
})

test('cooking amounts keep the fractions', () => {
  for (const dinner of DINNERS) {
    for (let people = 1; people <= 8; people++) {
      for (const { amount } of cookingAmounts(dinner, people)) assert.match(amount, /^[\d⅛¼⅜½⅝¾⅞]/)
    }
  }
  const bolognese = Object.fromEntries(
    cookingAmounts(DINNERS[0], 3).map(({ name, amount }) => [name, amount]),
  )
  assert.equal(bolognese['Brown onions'], '¾')
  assert.equal(bolognese['Chopped tomatoes'], '1½ cans')
})

test('the copied text holds the dinners, the list and the basics', () => {
  const text = listAsText(['curry', 'dhal'], 1)
  assert.match(text, /^Shopping list for 1 person\n\nDinners: Mild chicken curry with rice, Red/)
  assert.match(text, /\n\nPantry\n- Rice: 150 g\n/)
  assert.match(text, /Check you have: oil, curry powder, salt and pepper$/)
})

test('the starting picks are real dinners', () => {
  for (const id of STARTING_PICKS) assert.ok(DINNERS.some((dinner) => dinner.id === id), id)
})

test('the week for one person uses whole packs where it says it does', async () => {
  const { FOR_ONE_DINNERS, FOR_ONE_WEEK, SERVES, forOneListText } = await import('../src/lib/forOne.js')
  const list = amounts(FOR_ONE_DINNERS, SERVES)
  assert.equal(list['Beef mince'], '500 g')
  assert.equal(list['Coconut milk, 400 ml'], '1 can')
  assert.equal(list['Chopped tomatoes, 400 g'], '2 cans')
  assert.equal(list['Brown onions'], '2')
  // Every dinner is cooked once, and every leftover comes the day after it was cooked.
  const cooked = FOR_ONE_WEEK.filter((d) => d.cook).map((d) => d.cook)
  assert.deepEqual([...cooked].sort(), [...FOR_ONE_DINNERS].sort())
  FOR_ONE_WEEK.forEach((d, i) => {
    if (d.eat) assert.equal(FOR_ONE_WEEK[i - 1].cook, d.eat)
  })
  assert.match(forOneListText(), /^Shopping list for one person/)
})
