import assert from 'node:assert/strict'
import test from 'node:test'
import { COLES_STEPS, flybuysValue, formatDollars } from '../src/lib/points.js'

test('2,000 Flybuys points are worth $10 and take $2,000 to earn', () => {
  assert.deepEqual(flybuysValue('2000'), { value: 10, spend: 2000, oneShop: 10, toFirst: 0 })
})

test('Coles only takes off the fixed steps', () => {
  assert.equal(flybuysValue(1999).oneShop, 0)
  assert.equal(flybuysValue(1999).toFirst, 1)
  assert.equal(flybuysValue(8000).value, 40)
  assert.equal(flybuysValue(8000).oneShop, 30)
  assert.equal(flybuysValue(50000).oneShop, 100)
})

test('every Coles step pays the same half a cent a point', () => {
  for (const { points, off } of COLES_STEPS) assert.equal(flybuysValue(points).value, off)
})

test('no answer for numbers that make no sense', () => {
  for (const bad of ['', ' ', '-1', '10.5', 'x']) {
    assert.equal(flybuysValue(bad), null)
  }
})

test('dollars show cents only when there are some', () => {
  assert.equal(formatDollars(10), '$10')
  assert.equal(formatDollars(7.5), '$7.50')
  assert.equal(formatDollars(1234), '$1,234')
})

test('the written Flybuys answers match the maths', () => {
  assert.deepEqual([flybuysValue(5000).value, flybuysValue(5000).oneShop], [25, 20])
  assert.deepEqual([flybuysValue(10000).value, flybuysValue(10000).oneShop], [50, 50])
})
