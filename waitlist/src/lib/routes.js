// Every public page: the build writes one HTML file and one sitemap entry for each.
export const SITE_URL = 'https://www.reasiai.com'

export const ROUTES = [
  {
    path: '/',
    title: 'Reasi: Budget Meal Planner and Grocery List App, Sydney',
    description:
      "Set a weekly grocery budget. Reasi plans the week's dinners to fit it, builds one shopping list and shows what you spent. For Coles shoppers in Sydney.",
  },
  {
    path: '/coles-meal-planner',
    title: 'Coles Meal Planner for Your Weekly Budget | Reasi',
    description:
      'Plan a week of Coles dinners to a budget. Work out what you can spend per dinner, then use our free example week for two, with the full shopping list.',
  },
  {
    path: '/meal-planner-with-grocery-list',
    title: 'Meal Planner With Grocery List, Free to Use | Reasi',
    description:
      'Pick from 12 easy dinners, set how many people are eating and get one combined shopping list to copy. Free, with no sign-up.',
  },
  {
    path: '/weekly-grocery-budget',
    title: 'Weekly Grocery Budget for 1, 2 or a Family | Reasi',
    description:
      'What Australians spend on groceries a week: one person, couples and families. 2026 survey figures, healthy diet costs and how to work out your own number.',
  },
  {
    path: '/flybuys-points-value',
    title: 'How Much Are Flybuys Points Worth? Calculator | Reasi',
    description:
      '2,000 Flybuys points are worth $10 off at Coles. Enter your balance to see its value, the most you can take off one shop, and the rules on limits and expiry.',
  },
  {
    path: '/privacy',
    title: 'Privacy Policy | Reasi',
    description:
      'How Reasi collects, uses, stores, and deletes information when you plan meals and shop.',
  },
  {
    path: '/terms',
    title: 'Terms of Service | Reasi',
    description: 'The practical rules for using Reasi, its AI shopping tools, and Reasi Pro.',
  },
  {
    path: '/support',
    title: 'Reasi Support | Reasi',
    description:
      'Help with your account, meal plans, shopping lists, store routes, and photo tools.',
  },
]

export const NOT_FOUND = {
  path: '/404',
  title: 'Page not found | Reasi',
  description: 'This page does not exist.',
}

export function normalisePath(pathname) {
  return pathname.replace(/\/+$/, '') || '/'
}
