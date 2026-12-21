import assert from 'node:assert/strict'
import test from 'node:test'
import { formatDate, GUIDES } from '../src/lib/guides.js'
import { normalisePath, NOT_FOUND, ROUTES } from '../src/lib/routes.js'

test('every page has its own title and a description that fits a search result', () => {
  const pages = [...ROUTES, NOT_FOUND]
  assert.equal(new Set(pages.map((r) => r.title)).size, pages.length)
  assert.equal(new Set(pages.map((r) => r.description)).size, pages.length)
  for (const r of pages) {
    assert.ok(r.title.length <= 60, `${r.path} title is ${r.title.length} characters`)
    assert.ok(r.description.length <= 160, `${r.path} description is ${r.description.length}`)
  }
})

test('counts in search descriptions match the pages', async () => {
  const { DINNERS } = await import('../src/lib/dinners.js')
  const { ITEM_COUNT } = await import('../src/lib/groceryList.js')
  const description = (path) => ROUTES.find((r) => r.path === path).description
  assert.match(description('/meal-planner-with-grocery-list'), new RegExp(`\\b${DINNERS.length} easy dinners`))
  assert.match(description('/printable-grocery-list'), new RegExp(`^${ITEM_COUNT} common grocery items`))
})

test('the pages the App Store listing links to stay published', () => {
  const paths = ROUTES.map((r) => r.path)
  for (const p of ['/privacy', '/terms', '/support']) assert.ok(paths.includes(p))
})

test('every guide we link to is a published page', () => {
  const paths = ROUTES.map((r) => r.path)
  for (const { path } of GUIDES) assert.ok(paths.includes(path), path)
})

test('normalisePath ignores trailing slashes', () => {
  assert.equal(normalisePath('/'), '/')
  assert.equal(normalisePath('/privacy/'), '/privacy')
})

test('every guide has real dates, and was not changed before it was published', () => {
  for (const guide of GUIDES) {
    for (const date of [guide.published, guide.updated]) {
      assert.match(date, /^\d{4}-\d{2}-\d{2}$/, guide.path)
      assert.equal(new Date(`${date}T00:00:00Z`).toISOString().slice(0, 10), date, guide.path)
    }
    assert.ok(guide.updated >= guide.published, guide.path)
  }
})

test('formatDate writes dates the Australian way', () => {
  assert.equal(formatDate('2026-12-14'), '14 December 2026')
  assert.equal(formatDate('2027-01-04'), '4 January 2027')
})
