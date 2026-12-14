import assert from 'node:assert/strict'
import test from 'node:test'
import { GUIDES } from '../src/lib/guides.js'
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
