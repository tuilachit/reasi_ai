import assert from 'node:assert/strict'
import test from 'node:test'
import { pickSource, readSource } from '../src/lib/signupSource.js'
import { insertSignup } from '../src/lib/waitlist.js'

const SITE = 'https://www.reasiai.com'

test('readSource reads campaign tags and the page the visitor landed on', () => {
  assert.deepEqual(
    readSource({
      href: `${SITE}/coles-meal-planner?utm_source=Instagram&utm_medium=bio&utm_campaign=Launch`,
      referrer: 'https://l.instagram.com/?u=private',
    }),
    {
      utm_source: 'instagram',
      utm_medium: 'bio',
      utm_campaign: 'launch',
      referrer_host: 'l.instagram.com',
      landing_page: '/coles-meal-planner',
    },
  )
})

test('readSource keeps only the name of the referring site', () => {
  const source = readSource({ href: `${SITE}/`, referrer: 'https://www.google.com/search?q=secret' })
  assert.equal(source.referrer_host, 'google.com')
  assert.doesNotMatch(JSON.stringify(source), /secret/)
})

test('readSource does not count our own pages or a missing referrer', () => {
  for (const referrer of ['', 'not a url', `${SITE}/coles-meal-planner`, 'https://reasiai.com/']) {
    assert.equal(readSource({ href: `${SITE}/`, referrer }).referrer_host, null)
  }
})

test('readSource trims tags to what the table accepts', () => {
  const tag = encodeURIComponent(`  a\n${'b'.repeat(300)}`)
  const { utm_source } = readSource({ href: `${SITE}/?utm_source=${tag}&utm_medium=%20`, referrer: '' })
  assert.equal(utm_source, `a${'b'.repeat(119)}`)
  assert.equal(readSource({ href: `${SITE}/?utm_medium=%20`, referrer: '' }).utm_medium, null)
})

test('pickSource carries the first source to the form, until a new one arrives', () => {
  const google = readSource({ href: `${SITE}/coles-meal-planner`, referrer: 'https://google.com/' })
  const internal = readSource({ href: `${SITE}/`, referrer: `${SITE}/coles-meal-planner` })
  const instagram = readSource({ href: `${SITE}/?utm_source=instagram`, referrer: '' })

  assert.equal(pickSource(null, internal), internal)
  assert.equal(pickSource(google, internal), google)
  assert.equal(pickSource(google, instagram), instagram)
})

const signup = { email: 'a@example.com', weeklySupermarket: 'Coles', weeklySuburb: 'Ultimo' }
const source = readSource({ href: `${SITE}/?utm_source=instagram`, referrer: '' })

/** @param {Array<{ code: string } | null>} errors */
function fakeInsert(errors) {
  /** @type {Array<Record<string, unknown>>} */
  const rows = []
  return {
    rows,
    /** @param {Record<string, unknown>} row */
    insert: async (row) => ({ error: errors[rows.push(row) - 1] ?? null }),
  }
}

test('insertSignup saves the source with the sign-up', async () => {
  const { rows, insert } = fakeInsert([null])
  assert.equal(await insertSignup(insert, signup, source), null)
  assert.equal(rows.length, 1)
  assert.equal(rows[0].email, 'a@example.com')
  assert.equal(rows[0].utm_source, 'instagram')
})

test('insertSignup still saves the sign-up when the source is refused', async () => {
  const { rows, insert } = fakeInsert([{ code: 'PGRST204' }, null])
  assert.equal(await insertSignup(insert, signup, source), null)
  assert.deepEqual(rows[1], {
    email: 'a@example.com',
    weekly_supermarket: 'Coles',
    weekly_suburb: 'Ultimo',
  })
})

test('insertSignup does not try a duplicate email twice', async () => {
  const { rows, insert } = fakeInsert([{ code: '23505' }])
  assert.equal((await insertSignup(insert, signup, source))?.code, '23505')
  assert.equal(rows.length, 1)
})

test('insertSignup does not retry when the connection drops', async () => {
  const { rows, insert } = fakeInsert([{ code: '' }])
  assert.equal((await insertSignup(insert, signup, source))?.code, '')
  assert.equal(rows.length, 1)
})
