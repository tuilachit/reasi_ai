// Unit price maths for the unit price calculator. Prices are worked out per gram, millilitre or
// item, then shown the way Australian shelf tickets show them.

export const UNITS = {
  g: { kind: 'weight', factor: 1 },
  kg: { kind: 'weight', factor: 1000 },
  mL: { kind: 'volume', factor: 1 },
  L: { kind: 'volume', factor: 1000 },
  each: { kind: 'count', factor: 1 },
}

// How each kind is shown: [label, how many base units].
const SHOWN = {
  weight: [
    ['per 100 g', 100],
    ['per kg', 1000],
  ],
  volume: [
    ['per 100 mL', 100],
    ['per L', 1000],
  ],
  count: [['each', 1]],
}

const KIND_WORDS = { weight: 'by weight', volume: 'by volume', count: 'by the item' }

// '' and spaces count as empty. Allows "$4.50" and "1,000".
export function parseAmount(value) {
  const text = String(value ?? '').replace(/[$,\s]/g, '')
  if (text === '') return null
  const n = Number(text)
  return Number.isFinite(n) ? n : null
}

export function money(n) {
  if (n > 0 && n < 0.005) return 'less than 1c'
  // Round half a cent up, like a shelf ticket. 0.225 is stored as 0.22499..., so nudge it first.
  const cents = Math.round(n * 100 + 1e-9)
  return `$${(cents / 100).toFixed(2)}`
}

// Returns null until the price and size are both above zero.
export function unitPrice({ price, size, unit }) {
  const p = parseAmount(price)
  const s = parseAmount(size)
  const u = UNITS[unit]
  if (!u || p === null || s === null || p <= 0 || s <= 0) return null
  const perBase = p / (s * u.factor)
  if (!Number.isFinite(perBase * 1000)) return null
  return {
    kind: u.kind,
    perBase,
    shown: SHOWN[u.kind].map(([label, amount]) => ({ label, value: perBase * amount })),
  }
}

// Compares every item that has a price and size. Items are named by letter (A, B, C, D).
export function compareItems(items) {
  const results = items.map((item, i) => ({ name: String.fromCharCode(65 + i), unit: unitPrice(item) }))
  const filled = results.filter((r) => r.unit)
  const base = { results, cheapest: [], message: '' }

  if (filled.length < 2) {
    return { ...base, status: 'too-few', message: 'Add a price and size for at least two items.' }
  }

  const kinds = [...new Set(filled.map((r) => r.unit.kind))]
  if (kinds.length > 1) {
    const groups = kinds
      .map((kind) => `${listNames(filled.filter((r) => r.unit.kind === kind))} ${KIND_WORDS[kind]}`)
      .join(', ')
    return {
      ...base,
      status: 'mixed',
      message: `These can’t be compared: ${groups}. Use the same kind of unit for every item.`,
    }
  }

  // Round to a hundredth of a cent per display unit so 0.1 + 0.2 style errors don't split a tie.
  const key = (r) => Math.round(r.unit.shown[0].value * 10000)
  const best = Math.min(...filled.map(key))
  const cheapest = filled.filter((r) => key(r) === best).map((r) => r.name)
  if (cheapest.length === filled.length) {
    return { ...base, status: 'same', message: 'They all work out the same per unit.' }
  }

  const low = filled.find((r) => r.name === cheapest[0]).unit
  const others = filled
    .filter((r) => !cheapest.includes(r.name))
    .map((r) => {
      const percent = Math.round(((r.unit.perBase - low.perBase) / r.unit.perBase) * 100)
      return percent < 1 ? `about the same as ${r.name}` : `${percent}% less than ${r.name}`
    })
  const who = cheapest.length > 1 ? `${listNames(cheapest.map((name) => ({ name })))} are` : `${cheapest[0]} is`
  return {
    ...base,
    status: 'ok',
    cheapest,
    message: `${who} the best value at ${money(low.shown[0].value)} ${low.shown[0].label}. For the same amount, that’s ${joinWords(others)}.`,
  }
}

function listNames(rows) {
  return joinWords(rows.map((r) => r.name))
}

function joinWords(words) {
  if (words.length < 2) return words.join('')
  return `${words.slice(0, -1).join(', ')} and ${words.at(-1)}`
}
