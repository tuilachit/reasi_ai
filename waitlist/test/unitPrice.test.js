import assert from 'node:assert/strict'
import test from 'node:test'
import { compareItems, money, parseAmount, unitPrice } from '../src/lib/unitPrice.js'

test('unitPrice shows weight per 100 g and per kg', () => {
  const { kind, shown } = unitPrice({ price: '3', size: '500', unit: 'g' })
  assert.equal(kind, 'weight')
  assert.deepEqual(
    shown.map(({ label, value }) => [label, money(value)]),
    [
      ['per 100 g', '$0.60'],
      ['per kg', '$6.00'],
    ],
  )
})

test('kg and L packs convert before dividing', () => {
  assert.equal(money(unitPrice({ price: '7', size: '1', unit: 'kg' }).shown[0].value), '$0.70')
  assert.equal(money(unitPrice({ price: '$4.50', size: '2', unit: 'L' }).shown[1].value), '$2.25')
  assert.equal(money(unitPrice({ price: '6', size: '12', unit: 'each' }).shown[0].value), '$0.50')
})

test('empty, zero and junk inputs give no unit price', () => {
  for (const bad of [
    { price: '', size: '500', unit: 'g' },
    { price: '3', size: '0', unit: 'g' },
    { price: '0', size: '500', unit: 'g' },
    { price: '-1', size: '500', unit: 'g' },
    { price: 'abc', size: '500', unit: 'g' },
    { price: '3', size: '500', unit: 'cups' },
  ]) {
    assert.equal(unitPrice(bad), null)
  }
  assert.equal(parseAmount('1,000'), 1000)
  assert.equal(parseAmount('  '), null)
})

test('compareItems names the cheapest and says by how much', () => {
  const result = compareItems([
    { price: '3', size: '500', unit: 'g' },
    { price: '7', size: '1', unit: 'kg' },
  ])
  assert.equal(result.status, 'ok')
  assert.deepEqual(result.cheapest, ['A'])
  assert.match(result.message, /A is the best value at \$0\.60 per 100 g/)
  assert.match(result.message, /14% less than B/)
})

test('compareItems handles ties, too few items and mixed units', () => {
  assert.equal(
    compareItems([
      { price: '2', size: '500', unit: 'g' },
      { price: '4', size: '1', unit: 'kg' },
    ]).status,
    'same',
  )
  const tooFew = compareItems([
    { price: '2', size: '500', unit: 'g' },
    { price: '', size: '', unit: 'g' },
  ])
  assert.equal(tooFew.status, 'too-few')
  assert.deepEqual(tooFew.cheapest, [])

  const mixed = compareItems([
    { price: '2', size: '500', unit: 'g' },
    { price: '2', size: '1', unit: 'L' },
    { price: '3', size: '1', unit: 'kg' },
  ])
  assert.equal(mixed.status, 'mixed')
  assert.match(mixed.message, /A and C by weight, B by volume/)
})

test('no NaN reaches the message', () => {
  const result = compareItems([
    { price: '0', size: '0', unit: 'g' },
    { price: '1e400', size: '1', unit: 'g' },
    { price: '1', size: '1', unit: 'g' },
  ])
  assert.doesNotMatch(result.message, /NaN|Infinity/)
})

test('money rounds half a cent up, like a shelf ticket', () => {
  assert.equal(money(0.225), '$0.23')
  assert.equal(money(4.5 / 20), '$0.23')
  assert.equal(money(0.224), '$0.22')
  assert.equal(money(0.004), 'less than 1c')
})

// The worked examples on the unit price page quote these results. If the maths changes, fix the page.
test('the worked examples on the page match the calculator', () => {
  const check = (items, best, percent) => {
    const result = compareItems(items)
    assert.deepEqual(result.cheapest, [best])
    assert.match(result.message, new RegExp(`${percent}% less`))
  }
  check([{ price: '1.20', size: '500', unit: 'g' }, { price: '2.10', size: '1', unit: 'kg' }], 'B', 12)
  check([{ price: '4', size: '600', unit: 'mL' }, { price: '12', size: '2250', unit: 'mL' }], 'B', 20)
  check([{ price: '2.50', size: '1', unit: 'kg' }, { price: '10', size: '5', unit: 'kg' }], 'B', 20)
  check([{ price: '4', size: '1', unit: 'each' }, { price: '15', size: '4', unit: 'each' }], 'B', 6)
})
