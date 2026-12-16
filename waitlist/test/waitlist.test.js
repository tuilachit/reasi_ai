import assert from 'node:assert/strict'
import test from 'node:test'
import {
  formatFlooredPlus,
  formatWaitlistCount,
  submitSignup,
  validateWaitlistSignup,
  WAITLIST_ERRORS,
} from '../src/lib/waitlist.js'

test('formatFlooredPlus floors valid counts and safely handles invalid values', () => {
  assert.equal(formatFlooredPlus(103.9), '103+')
  assert.equal(formatFlooredPlus('42'), '42+')
  assert.equal(formatFlooredPlus(-1), '0+')
  assert.equal(formatFlooredPlus('not-a-number'), '0+')
})

test('validateWaitlistSignup normalizes a complete signup', () => {
  assert.deepEqual(
    validateWaitlistSignup({
      email: '  Shopper@Example.COM ',
      weeklySupermarket: '  Woolworths ',
      weeklySuburb: '  Ultimo ',
    }),
    {
      ok: true,
      value: {
        email: 'shopper@example.com',
        weeklySupermarket: 'Woolworths',
        weeklySuburb: 'Ultimo',
      },
    },
  )
})

test('validateWaitlistSignup rejects malformed email addresses', () => {
  assert.deepEqual(
    validateWaitlistSignup({
      email: 'missing-at.example.com',
      weeklySupermarket: 'Coles',
      weeklySuburb: 'Sydney',
    }),
    { ok: false, error: WAITLIST_ERRORS.invalidEmail },
  )
})

test('validateWaitlistSignup requires both shopping-location fields', () => {
  assert.deepEqual(
    validateWaitlistSignup({
      email: 'shopper@example.com',
      weeklySupermarket: 'Aldi',
      weeklySuburb: ' ',
    }),
    { ok: false, error: WAITLIST_ERRORS.locationRequired },
  )
})

test('formatWaitlistCount shows only real sign-ups and hides a count it cannot back up', () => {
  assert.equal(formatWaitlistCount(30), '30+')
  assert.equal(formatWaitlistCount(1), '1+')
  assert.equal(formatWaitlistCount(0), null)
  assert.equal(formatWaitlistCount(null), null)
  assert.equal(formatWaitlistCount(undefined), null)
  assert.equal(formatWaitlistCount('not-a-number'), null)
})

const signup = { email: ' Shopper@Example.com ', weeklySupermarket: 'Coles', weeklySuburb: 'Ultimo' }
const source = {
  utm_source: null,
  utm_medium: null,
  utm_campaign: null,
  referrer_host: 'google.com',
  landing_page: '/unit-price-calculator',
}

// Stands in for the database: answers each insert with the next error, and remembers the rows.
function fakeClient(...errors) {
  const rows = []
  const insert = async (row) => {
    rows.push(row)
    return { error: errors.shift() ?? null }
  }
  return { rows, from: (table) => (assert.equal(table, 'waitlist_signups'), { insert }) }
}

test('submitSignup saves the sign-up with the page that brought the visitor', async () => {
  const client = fakeClient()
  assert.deepEqual(await submitSignup(client, signup, source), { ok: true })
  assert.deepEqual(client.rows, [
    { email: 'shopper@example.com', weekly_supermarket: 'Coles', weekly_suburb: 'Ultimo', ...source },
  ])
})

test('submitSignup explains a duplicate, a failure, a bad email and a missing database', async () => {
  const errorFor = async (client, input = signup) => (await submitSignup(client, input, null)).error
  assert.equal(await errorFor(fakeClient({ code: '23505' })), WAITLIST_ERRORS.duplicate)
  assert.equal(await errorFor(null), WAITLIST_ERRORS.notConfigured)

  const unused = fakeClient()
  assert.equal(await errorFor(unused, { ...signup, email: 'nope' }), WAITLIST_ERRORS.invalidEmail)
  assert.equal(unused.rows.length, 0)

  const offline = { from: () => ({ insert: () => Promise.reject(new Error('offline')) }) }
  assert.equal(await errorFor(offline), WAITLIST_ERRORS.failed)
})
