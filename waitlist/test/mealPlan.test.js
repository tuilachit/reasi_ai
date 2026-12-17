import assert from 'node:assert/strict'
import test from 'node:test'
import { DINNERS } from '../src/lib/dinners.js'
import { DAYS, fillDinners, LAYOUTS, printRows, weekFrom } from '../src/lib/mealPlan.js'

test('a week has every day once, starting where you ask', () => {
  assert.deepEqual(weekFrom('Monday'), DAYS)
  assert.deepEqual(weekFrom('Sunday').slice(0, 2), ['Sunday', 'Monday'])
  for (const day of DAYS) {
    assert.equal(weekFrom(day)[0], day)
    assert.deepEqual([...weekFrom(day)].sort(), [...DAYS].sort())
  }
})

test('filling dinners keeps what is typed and never repeats a dinner', () => {
  const typed = { 'Tuesday Dinner': DINNERS[0].name.toUpperCase(), 'Friday Dinner': 'Takeaway' }
  const plan = fillDinners(typed, DAYS)
  assert.equal(plan['Tuesday Dinner'], typed['Tuesday Dinner'])
  assert.equal(plan['Friday Dinner'], 'Takeaway')
  const dinners = DAYS.map((day) => plan[`${day} Dinner`].toLowerCase())
  assert.equal(new Set(dinners).size, 7)
  assert.deepEqual(Object.keys(typed).length, 2, 'the plan passed in is not changed')
})

test('a box holding only spaces counts as empty', () => {
  assert.equal(fillDinners({ 'Monday Dinner': '  ' }, DAYS)['Monday Dinner'], DINNERS[0].name)
})

test('the paper has a row per day and a cell per column, with blanks left blank', () => {
  for (const layout of Object.keys(LAYOUTS)) {
    const rows = printRows(layout, weekFrom('Sunday'), { 'Sunday Dinner': ' Roast ' })
    assert.equal(rows.length, 7)
    assert.equal(rows[0].day, 'Sunday')
    const { columns } = LAYOUTS[layout]
    assert.equal(rows[0].cells[columns.indexOf('Dinner')], 'Roast')
    assert.ok(rows.every(({ cells }) => cells.length === columns.length))
    assert.ok(printRows(layout, DAYS).every(({ cells }) => cells.every((text) => text === '')))
  }
})
