const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Postgres: this email is already in the table.
export const DUPLICATE_EMAIL = '23505'

export const WAITLIST_ERRORS = {
  invalidEmail: 'Enter a valid email address.',
  locationRequired: 'Tell us your weekly supermarket and suburb.',
  notConfigured: 'Supabase client is not configured. Please check your environment variables.',
  duplicate: "Looks like you're already on the list!",
  failed: 'Something went wrong submitting the form. Please try again in a moment.',
}

/**
 * @param {unknown} count
 */
export function formatFlooredPlus(count) {
  const numericCount = Number(count)
  if (!Number.isFinite(numericCount) || numericCount < 0) {
    return '0+'
  }
  return `${Math.floor(numericCount)}+`
}

/**
 * The waitlist number shown on the homepage: real sign-ups only, or null when there's
 * nothing true to show (count not loaded, invalid, or zero), so the page says "Join the waitlist."
 * @param {unknown} count
 * @returns {string | null}
 */
export function formatWaitlistCount(count) {
  const numericCount = Number(count)
  if (count === null || count === undefined || !Number.isFinite(numericCount) || numericCount < 1) {
    return null
  }
  return formatFlooredPlus(numericCount)
}

/**
 * @typedef {{
 *   email: string,
 *   weeklySupermarket: string,
 *   weeklySuburb: string,
 * }} WaitlistSignup
 */

/**
 * @param {{
 *   email: unknown,
 *   weeklySupermarket: unknown,
 *   weeklySuburb: unknown,
 * }} input
 * @returns {{ ok: true, value: WaitlistSignup } | { ok: false, error: string }}
 */
export function validateWaitlistSignup(input) {
  const email = typeof input.email === 'string' ? input.email.trim() : ''
  const weeklySupermarket =
    typeof input.weeklySupermarket === 'string' ? input.weeklySupermarket.trim() : ''
  const weeklySuburb = typeof input.weeklySuburb === 'string' ? input.weeklySuburb.trim() : ''

  if (!EMAIL_REGEX.test(email)) {
    return { ok: false, error: WAITLIST_ERRORS.invalidEmail }
  }

  if (!weeklySupermarket || !weeklySuburb) {
    return { ok: false, error: WAITLIST_ERRORS.locationRequired }
  }

  return {
    ok: true,
    value: {
      email: email.toLowerCase(),
      weeklySupermarket,
      weeklySuburb,
    },
  }
}

/**
 * Saves a sign-up with where it came from. If that is refused, the sign-up is saved without the
 * source: losing a source is fine, losing a sign-up is not.
 * @template {{ code?: string }} E
 * @param {(row: Record<string, unknown>) => PromiseLike<{ error: E | null }>} insert
 * @param {WaitlistSignup} signup
 * @param {import('./signupSource.js').SignupSource | null} source
 * @returns {Promise<E | null>}
 */
export async function insertSignup(insert, signup, source) {
  const row = {
    email: signup.email,
    weekly_supermarket: signup.weeklySupermarket,
    weekly_suburb: signup.weeklySuburb,
  }
  const { error } = await insert({ ...row, ...source })
  // No code means no answer from the database, so the sign-up may already be saved.
  if (!error?.code || !source || error.code === DUPLICATE_EMAIL) return error

  console.warn('Waitlist source was not saved:', error)
  return (await insert(row)).error
}

/**
 * Checks a sign-up and saves it. Every sign-up form uses this, so they share the same rules and
 * messages. Never throws.
 * @param {{ from: (table: string) => { insert: (row: Record<string, unknown>) => PromiseLike<{ error: { code?: string } | null }> } } | null} client
 * @param {{ email: unknown, weeklySupermarket: unknown, weeklySuburb: unknown }} input
 * @param {import('./signupSource.js').SignupSource | null} source
 * @returns {Promise<{ ok: true } | { ok: false, error: string }>}
 */
export async function submitSignup(client, input, source) {
  const validation = validateWaitlistSignup(input)
  if (!validation.ok) return validation
  if (!client) return { ok: false, error: WAITLIST_ERRORS.notConfigured }

  try {
    const error = await insertSignup(
      (row) => client.from('waitlist_signups').insert(row),
      validation.value,
      source,
    )
    if (!error) return { ok: true }
    if (error.code === DUPLICATE_EMAIL) return { ok: false, error: WAITLIST_ERRORS.duplicate }
    throw error
  } catch (error) {
    console.error('Failed to add email to waitlist:', error)
    return { ok: false, error: WAITLIST_ERRORS.failed }
  }
}
