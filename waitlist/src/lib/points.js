// Flybuys gives $10 off for 2,000 points at Coles, and 1 point per $1 spent.
const POINTS_PER_REWARD = 2000
const REWARD = 10

// What Coles offers at the checkout, from its media release of 15 July 2026.
export const COLES_STEPS = [
  { points: 2000, off: 10 },
  { points: 4000, off: 20 },
  { points: 6000, off: 30 },
  { points: 10000, off: 50 },
  { points: 14000, off: 70 },
  { points: 20000, off: 100 },
]

// Reads what someone typed. Returns null unless it's a whole number, zero or more.
function wholePoints(typed) {
  const points = String(typed).trim() === '' ? NaN : Number(typed)
  return Number.isSafeInteger(points) && points >= 0 ? points : null
}

// `spend` is what it takes to earn the points at 1 per $1, with no bonus offers.
export function flybuysValue(typed) {
  const points = wholePoints(typed)
  if (points === null) return null
  const step = COLES_STEPS.findLast((s) => points >= s.points)
  return {
    value: (points / POINTS_PER_REWARD) * REWARD,
    spend: points,
    oneShop: step ? step.off : 0,
    toFirst: Math.max(0, POINTS_PER_REWARD - points),
  }
}

export const formatNumber = (n) => n.toLocaleString('en-AU')

export function formatDollars(n) {
  const digits = Number.isInteger(n) ? 0 : 2
  return `$${n.toLocaleString('en-AU', { minimumFractionDigits: digits, maximumFractionDigits: digits })}`
}
