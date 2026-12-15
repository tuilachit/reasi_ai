// Works out how a visitor found the site, so a waitlist sign-up can be traced to its channel.
// Pages are separate documents, so the source is noted on the first page and kept for this tab
// only, ready for when the visitor reaches the form. Only the referring site's name is kept,
// never the full address, which can carry search terms or personal details.

const STORAGE_KEY = 'reasi-signup-source'

// These match the limits on the waitlist_signups columns.
const MAX_TAG = 120
const MAX_HOST = 253
const MAX_PATH = 200

/**
 * @typedef {{
 *   utm_source: string | null,
 *   utm_medium: string | null,
 *   utm_campaign: string | null,
 *   referrer_host: string | null,
 *   landing_page: string | null,
 * }} SignupSource
 */

/**
 * @param {unknown} value
 * @param {number} max
 * @returns {string | null}
 */
function clean(value, max) {
  if (typeof value !== 'string') return null
  return value.replace(/\p{Cc}/gu, '').trim().slice(0, max).trim() || null
}

/** @param {string} host */
const withoutWww = (host) => host.toLowerCase().replace(/^www\./, '')

/**
 * The source of one page view. A link from our own site is not a source.
 * @param {{ href: string, referrer: string }} page
 * @returns {SignupSource}
 */
export function readSource({ href, referrer }) {
  const url = new URL(href)
  let referrerHost = null
  try {
    const host = withoutWww(new URL(referrer).hostname)
    if (host !== withoutWww(url.hostname)) referrerHost = clean(host, MAX_HOST)
  } catch {
    // No referrer, or one that isn't a web address.
  }

  /** @param {string} name */
  const tag = (name) => clean(url.searchParams.get(name), MAX_TAG)?.toLowerCase() ?? null

  return {
    utm_source: tag('utm_source'),
    utm_medium: tag('utm_medium'),
    utm_campaign: tag('utm_campaign'),
    referrer_host: referrerHost,
    landing_page: clean(url.pathname, MAX_PATH),
  }
}

/**
 * Keeps the source already noted, unless the visitor has come back in from somewhere new.
 * @param {SignupSource | null} saved
 * @param {SignupSource} current
 * @returns {SignupSource}
 */
export function pickSource(saved, current) {
  const cameFromSomewhere = current.utm_source || current.utm_campaign || current.referrer_host
  return saved && !cameFromSomewhere ? saved : current
}

/** @type {SignupSource | null} */
let source = null

/** Call once when a page loads. Never throws: knowing the source must not break the page. */
export function noteSource() {
  try {
    const current = readSource({ href: window.location.href, referrer: document.referrer })
    source = current
    const saved = window.sessionStorage.getItem(STORAGE_KEY)
    source = pickSource(saved ? JSON.parse(saved) : null, current)
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(source))
  } catch {
    // Storage can be blocked. This page's own source still counts.
  }
}

/** @returns {SignupSource | null} */
export function getSource() {
  return source
}
