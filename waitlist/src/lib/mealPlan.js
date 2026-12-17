// The printable meal planner: which days and meals are on the page, and what goes on paper.
import { DINNERS } from './dinners.js'

export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

// Each layout is a name and the columns it prints.
export const LAYOUTS = {
  dinners: { name: 'Dinners only', columns: ['Dinner', 'Notes'] },
  meals: { name: 'Breakfast, lunch and dinner', columns: ['Breakfast', 'Lunch', 'Dinner'] },
}

// Seven days in order, starting on the one given.
export function weekFrom(start) {
  const first = DAYS.indexOf(start)
  return first < 1 ? DAYS : [...DAYS.slice(first), ...DAYS.slice(0, first)]
}

export const cell = (day, column) => `${day} ${column}`

// Puts an example dinner in every empty dinner box, in page order. Keeps what's already typed and
// doesn't suggest a dinner that's already on the plan.
export function fillDinners(plan, days) {
  const typed = new Set(days.map((day) => (plan[cell(day, 'Dinner')] ?? '').trim().toLowerCase()))
  const ideas = DINNERS.map(({ name }) => name).filter((name) => !typed.has(name.toLowerCase()))
  const next = { ...plan }
  for (const day of days) {
    const key = cell(day, 'Dinner')
    if (!(next[key] ?? '').trim()) next[key] = ideas.shift()
  }
  return next
}

// Rows for the paper: one per day, with the text for each column, or '' when it's empty.
export function printRows(layout, days, plan = {}) {
  return days.map((day) => ({
    day,
    cells: LAYOUTS[layout].columns.map((column) => (plan[cell(day, column)] ?? '').trim()),
  }))
}
