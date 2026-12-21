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
    title: 'Coles Meal Planner App for Your Weekly Budget | Reasi',
    description:
      'Does the Coles app have a meal planner? What it does, how Reasi plans Coles dinners to a budget, and a free example week for two with the shopping list.',
  },
  {
    path: '/meal-planner-with-grocery-list',
    title: 'Free Meal Planner With Grocery List, No Sign-Up | Reasi',
    description:
      'Pick from 18 easy dinners, set how many people are eating and get one combined shopping list to copy, sorted by aisle. Free, with no sign-up.',
  },
  {
    path: '/weekly-grocery-budget',
    title: 'Average Grocery Bill for 1, 2 or a Family in 2026 | Reasi',
    description:
      'Australians living alone say they spend $121 to $152 a week on groceries ($524 to $659 a month), couples $174 to $200. Survey figures and a healthy diet cost.',
  },
  {
    path: '/flybuys-points-value',
    title: 'Flybuys Points to Dollars: Calculator and Table | Reasi',
    description:
      '2,000 Flybuys points are worth $10 at Coles. See what 5,000, 10,000 or 20,000 points are worth, the most off one shop, and the rules on limits and expiry.',
  },
  {
    path: '/printable-grocery-list',
    title: 'Free Printable Grocery List, Print or Save as PDF | Reasi',
    description:
      '85 common grocery items sorted by aisle on one A4 page. Tick what you need and print it, or print it blank. Plus what to buy once a month. Free, no sign-up.',
  },
  {
    path: '/printable-meal-planner',
    title: 'Free Printable Weekly Meal Planner, One A4 Page | Reasi',
    description:
      'Type in your week or print it blank. Choose dinners only or three meals a day, with space for a shopping list. Fits one A4 page. Free, no sign-up.',
  },
  {
    path: '/grocery-list-for-one-person',
    title: 'Grocery List for One Person for a Week, 8 Meals | Reasi',
    description:
      'Cook four dinners, eat eight meals and use up every pack. A week of shopping for one person, with the full list to copy and what to freeze on which day.',
  },
  {
    path: '/unit-price-calculator',
    title: 'Unit Price Calculator: Cost per kg, 100 g or Litre | Reasi',
    description:
      'Which pack is better value? Compare prices per 100 g, kg, litre or item, with worked examples: big vs small, multipacks and specials. Free, no sign-up.',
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
