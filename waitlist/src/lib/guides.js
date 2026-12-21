// The public guide pages, in the order they're linked. Dates are when the page was first
// published and last changed (YYYY-MM-DD): they feed the "Last updated" line, Google's
// article details and the sitemap, so change `updated` whenever a page's facts change.
export const GUIDES = [
  {
    path: '/coles-meal-planner',
    name: 'Coles meal planner',
    published: '2026-12-14',
    updated: '2026-12-21',
  },
  {
    path: '/meal-planner-with-grocery-list',
    name: 'Meal planner with grocery list',
    published: '2026-12-14',
    updated: '2026-12-21',
  },
  {
    path: '/weekly-grocery-budget',
    name: 'Weekly grocery budget',
    published: '2026-12-14',
    updated: '2026-12-21',
  },
  {
    path: '/flybuys-points-value',
    name: 'Flybuys points value',
    published: '2026-12-14',
    updated: '2026-12-21',
  },
  {
    path: '/printable-grocery-list',
    name: 'Printable grocery list',
    published: '2026-12-15',
    updated: '2026-12-21',
  },
  {
    path: '/printable-meal-planner',
    name: 'Printable meal planner',
    published: '2026-12-17',
    updated: '2026-12-21',
  },
  {
    path: '/grocery-list-for-one-person',
    name: 'Grocery list for one person',
    published: '2026-12-21',
    updated: '2026-12-21',
  },
  {
    path: '/unit-price-calculator',
    name: 'Unit price calculator',
    published: '2026-12-15',
    updated: '2026-12-21',
  },
]

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

// '2026-12-14' -> '14 December 2026', without Intl, so the server and browser always agree.
export function formatDate(iso) {
  const [year, month, day] = iso.split('-').map(Number)
  return `${day} ${MONTHS[month - 1]} ${year}`
}

export function findGuide(path) {
  return GUIDES.find((guide) => guide.path === path)
}
