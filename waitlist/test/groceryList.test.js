import assert from 'node:assert/strict'
import test from 'node:test'
import { BLANK_LINES, CATEGORIES, EXTRA_LINES, ITEM_COUNT, printSheet } from '../src/lib/groceryList.js'

const allItems = CATEGORIES.flatMap(({ items }) => items)

test('no item appears twice, even in a different case', () => {
  const names = allItems.map((item) => item.toLowerCase())
  assert.equal(new Set(names).size, names.length)
  assert.equal(ITEM_COUNT, names.length)
})

test('every section has a unique name and some items', () => {
  assert.equal(new Set(CATEGORIES.map(({ name }) => name)).size, CATEGORIES.length)
  for (const { name, items } of CATEGORIES) assert.ok(items.length > 0, `${name} is empty`)
})

test('the blank list prints every item with empty lines under each section', () => {
  const sheet = printSheet('blank', ['Milk'])
  assert.deepEqual(
    sheet.map(({ name }) => name),
    CATEGORIES.map(({ name }) => name),
  )
  assert.equal(sheet.flatMap(({ items }) => items).length, ITEM_COUNT)
  assert.ok(sheet.every(({ blanks }) => blanks === BLANK_LINES))
})

test('the ticked list keeps walking order and drops empty sections', () => {
  const sheet = printSheet('ticked', ['Milk', 'Bananas', 'Eggs', 'Not a real item'])
  assert.deepEqual(sheet, [
    { name: 'Fruit and veg', items: ['Bananas'], blanks: 0 },
    { name: 'Dairy and eggs', items: ['Milk', 'Eggs'], blanks: 0 },
    { name: 'Anything else', items: [], blanks: EXTRA_LINES },
  ])
})

test('nothing ticked leaves only the empty lines', () => {
  assert.deepEqual(printSheet('ticked'), [{ name: 'Anything else', items: [], blanks: EXTRA_LINES }])
})
