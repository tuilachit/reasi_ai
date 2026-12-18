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
      'What Australians spend on groceries a week: one person, couples and families. 2026 survey figures, what to allow for cleaning supplies, and your own number.',
  },
  {
    path: '/flybuys-points-value',
    title: 'How Much Are Flybuys Points Worth? Calculator | Reasi',
    description:
      '2,000 Flybuys points are worth $10 off at Coles. Enter your balance to see its value, the most you can take off one shop, and the rules on limits and expiry.',
  },
  {
    path: '/printable-grocery-list',
    title: 'Free Printable Grocery List, Sorted by Aisle | Reasi',
    description:
      'Tick what you need and print just those items, or print the blank list for the fridge. Sorted by supermarket section to fit one A4 page. Free, no sign-up.',
  },
  {
    path: '/printable-meal-planner',
    title: 'Free Printable Weekly Meal Planner, One A4 Page | Reasi',
    description:
      'Type in your week or print it blank. Choose dinners only or three meals a day, with space for a shopping list. Fits one A4 page. Free, no sign-up.',
  },
  {
    path: '/unit-price-calculator',
    title: 'Unit Price Calculator: Which Pack Is Better Value? | Reasi',
    description:
      'Compare two or three packs per 100 g, kg, litre or item. Plus how unit pricing works in Australian supermarkets and when the shelf ticket won’t help.',
  },
  {
    path: '/about',
    title: 'About Reasi: Budget Meal Planner Made in Sydney',
    description:
      'Who makes Reasi, what the app does, and how its free grocery and meal planning guides are written and checked.',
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
    description: 'The practical rules for using Reasi and its AI meal planning and shopping tools.',
  },
  {
    path: '/support',
    title: 'Reasi Support | Reasi',
    description:
      'Help with your Reasi account, meal plans, shopping lists, aisle order, and photo tools.',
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
